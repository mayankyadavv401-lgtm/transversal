# Backend Integration Guide - Document AI Classification

## Overview
This guide details the complete backend architecture for the Document AI Classification feature, including database schema, file storage, and Colab agent integration.

## 1. Database Schema

### Firestore Collection: `user_documents`

**Collection Path**: `/user_documents/{document_id}`

**Document Structure**:
```typescript
{
  document_id: string;          // Auto-generated Firestore document ID
  user_id: string;              // Foreign key to users collection
  file_name: string;            // Original filename (e.g., "contract.pdf")
  file_type: string;            // File extension (pdf, docx, csv, etc.)
  gcs_storage_path: string;     // Full GCS path: gs://bucket-name/users/{user_id}/{document_id}/{file_name}
  gcs_signed_url?: string;      // Temporary signed URL for file access (expires in 7 days)
  file_size: number;            // File size in bytes
  status: DocumentStatus;       // UPLOADED | PROCESSING | PROCESSED | FAILED | NEEDS_REVIEW
  ai_classification: string | null;  // AI output: "Privacy Policy", "NDA", "Vendor Contract", etc.
  ai_confidence: number | null; // Confidence score 0-1 (null until processed)
  ai_metadata?: {               // Additional AI analysis results
    extracted_text_preview?: string;
    key_entities?: string[];
    suggested_tags?: string[];
    processing_notes?: string;
  };
  uploaded_at: Timestamp;       // Server timestamp
  processing_started_at?: Timestamp;
  processing_completed_at?: Timestamp;
  error_message?: string;       // Error details if status === FAILED
}
```

**Indexes Required** (for Firestore):
```javascript
// Composite indexes needed for efficient querying
{
  collection: "user_documents",
  fields: [
    { fieldPath: "user_id", order: "ASCENDING" },
    { fieldPath: "status", order: "ASCENDING" },
    { fieldPath: "uploaded_at", order: "DESCENDING" }
  ]
},
{
  collection: "user_documents",
  fields: [
    { fieldPath: "status", order: "ASCENDING" },
    { fieldPath: "uploaded_at", order: "ASCENDING" }
  ]
}
```

## 2. Google Cloud Storage (GCS) Structure

### Bucket Configuration

**Bucket Name**: `compliance-documents-prod` (or your project-specific name)

**Folder Structure**:
```
compliance-documents-prod/
└── users/
    └── {user_id}/
        └── {document_id}/
            └── {original_filename}
```

**Example**:
```
gs://compliance-documents-prod/users/abc123/doc456/privacy_policy_2024.pdf
```

### Storage Rules:
- **Versioning**: Enabled (keep previous versions for 30 days)
- **Lifecycle**: Delete files older than 365 days (configurable)
- **Access**: Private by default, signed URLs for temporary access
- **Encryption**: Google-managed encryption keys

## 3. File Upload Flow (Web App → GCS → Database)

### Step 1: User Initiates Upload

**Frontend (React)**:
```typescript
const handleFileUpload = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch('/api/upload-document', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${await user.getIdToken()}` // Firebase Auth token
    },
    body: formData
  });
  
  const result = await response.json();
  return result.document_id;
};
```

### Step 2: Backend API Endpoint

**API Route**: `/api/upload-document` (Next.js API route or Cloud Function)

```typescript
// app/api/upload-document/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { Storage } from '@google-cloud/storage';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

const storage = new Storage();
const bucket = storage.bucket('compliance-documents-prod');
const db = getFirestore();

export async function POST(request: NextRequest) {
  try {
    // 1. Verify Firebase Auth token
    const token = request.headers.get('authorization')?.split('Bearer ')[1];
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const decodedToken = await getAuth().verifyIdToken(token);
    const userId = decodedToken.uid;

    // 2. Parse uploaded file
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // 3. Generate document ID
    const documentRef = db.collection('user_documents').doc();
    const documentId = documentRef.id;

    // 4. Upload to GCS
    const gcsPath = `users/${userId}/${documentId}/${file.name}`;
    const fileBuffer = Buffer.from(await file.arrayBuffer());
    
    const gcsFile = bucket.file(gcsPath);
    await gcsFile.save(fileBuffer, {
      metadata: {
        contentType: file.type,
        metadata: {
          userId,
          documentId,
          originalName: file.name
        }
      }
    });

    // 5. Generate signed URL (valid for 7 days)
    const [signedUrl] = await gcsFile.getSignedUrl({
      action: 'read',
      expires: Date.now() + 7 * 24 * 60 * 60 * 1000
    });

    // 6. Create Firestore record
    await documentRef.set({
      document_id: documentId,
      user_id: userId,
      file_name: file.name,
      file_type: file.name.split('.').pop()?.toLowerCase() || 'unknown',
      gcs_storage_path: `gs://compliance-documents-prod/${gcsPath}`,
      gcs_signed_url: signedUrl,
      file_size: file.size,
      status: 'UPLOADED',
      ai_classification: null,
      ai_confidence: null,
      uploaded_at: Timestamp.now()
    });

    return NextResponse.json({
      success: true,
      document_id: documentId,
      message: 'Document uploaded successfully'
    });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
```

## 4. Google Colab AI Agent (Worker)

### Colab Notebook Structure

**File**: `document_classifier_worker.ipynb`

**Dependencies**:
```python
!pip install google-cloud-firestore google-cloud-storage firebase-admin PyPDF2 docx python-magic transformers torch
```

**Main Worker Script**:
```python
import os
import time
from google.cloud import firestore, storage
from google.oauth2 import service_account
from datetime import datetime
import PyPDF2
import docx
import io

# Initialize clients
credentials = service_account.Credentials.from_service_account_file('service-account-key.json')
db = firestore.Client(credentials=credentials)
storage_client = storage.Client(credentials=credentials)
bucket = storage_client.bucket('compliance-documents-prod')

# Load your AI model (example using Hugging Face)
from transformers import pipeline
classifier = pipeline("zero-shot-classification", model="facebook/bart-large-mnli")

# Classification categories
DOCUMENT_TYPES = [
    "Privacy Policy",
    "Terms of Service",
    "NDA (Non-Disclosure Agreement)",
    "Vendor Contract",
    "Data Processing Agreement",
    "Employee Agreement",
    "Compliance Report",
    "Other"
]

def extract_text_from_pdf(file_bytes):
    """Extract text from PDF file"""
    pdf_reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
    text = ""
    for page in pdf_reader.pages:
        text += page.extract_text()
    return text[:5000]  # Limit to first 5000 chars

def extract_text_from_docx(file_bytes):
    """Extract text from DOCX file"""
    doc = docx.Document(io.BytesIO(file_bytes))
    text = "\n".join([para.text for para in doc.paragraphs])
    return text[:5000]

def classify_document(text):
    """Classify document using AI model"""
    result = classifier(text, DOCUMENT_TYPES)
    return {
        "classification": result['labels'][0],
        "confidence": result['scores'][0]
    }

def process_documents():
    """Main worker loop"""
    print("🤖 AI Worker started. Looking for documents to process...")
    
    while True:
        try:
            # 1. Find documents with status = UPLOADED
            docs_ref = db.collection('user_documents').where('status', '==', 'UPLOADED').limit(10)
            docs = docs_ref.get()
            
            if not docs:
                print("⏳ No documents to process. Waiting...")
                time.sleep(30)  # Check every 30 seconds
                continue
            
            for doc in docs:
                doc_data = doc.to_dict()
                doc_id = doc.id
                
                print(f"\n📄 Processing: {doc_data['file_name']}")
                
                # 2. Update status to PROCESSING
                doc.reference.update({
                    'status': 'PROCESSING',
                    'processing_started_at': firestore.SERVER_TIMESTAMP
                })
                
                try:
                    # 3. Download file from GCS
                    gcs_path = doc_data['gcs_storage_path'].replace('gs://compliance-documents-prod/', '')
                    blob = bucket.blob(gcs_path)
                    file_bytes = blob.download_as_bytes()
                    
                    # 4. Extract text based on file type
                    file_type = doc_data['file_type'].lower()
                    if file_type == 'pdf':
                        text = extract_text_from_pdf(file_bytes)
                    elif file_type in ['docx', 'doc']:
                        text = extract_text_from_docx(file_bytes)
                    else:
                        raise ValueError(f"Unsupported file type: {file_type}")
                    
                    # 5. Classify document
                    result = classify_document(text)
                    
                    # 6. Determine if needs review (low confidence)
                    status = 'NEEDS_REVIEW' if result['confidence'] < 0.7 else 'PROCESSED'
                    
                    # 7. Update Firestore with results
                    doc.reference.update({
                        'status': status,
                        'ai_classification': result['classification'],
                        'ai_confidence': result['confidence'],
                        'ai_metadata': {
                            'extracted_text_preview': text[:500],
                            'processing_notes': f"Processed with {result['confidence']:.2%} confidence"
                        },
                        'processing_completed_at': firestore.SERVER_TIMESTAMP
                    })
                    
                    print(f"✅ Success: {result['classification']} ({result['confidence']:.2%})")
                
                except Exception as e:
                    # Handle processing errors
                    print(f"❌ Error: {str(e)}")
                    doc.reference.update({
                        'status': 'FAILED',
                        'error_message': str(e),
                        'processing_completed_at': firestore.SERVER_TIMESTAMP
                    })
            
            time.sleep(10)  # Wait before next batch
            
        except Exception as e:
            print(f"⚠️ Worker error: {str(e)}")
            time.sleep(60)

# Run the worker
if __name__ == "__main__":
    process_documents()
```

### Running the Worker

**Option 1: Manual Execution**
```bash
# In Colab
!python document_classifier_worker.py
```

**Option 2: Scheduled Execution (Recommended)**
- Use Google Cloud Scheduler to trigger Cloud Function
- Cloud Function spins up Colab notebook or runs worker script
- Run every 5-15 minutes

## 5. Frontend Integration

### Real-time Status Updates

**React Hook for Live Updates**:
```typescript
// app/dashboard/documents/useDocuments.ts
import { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export function useDocuments(userId: string) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'user_documents'),
      where('user_id', '==', userId),
      orderBy('uploaded_at', 'desc')
    );

    // Real-time listener
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setDocuments(docs);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  return { documents, loading };
}
```

## 6. Security Considerations

### Firestore Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /user_documents/{documentId} {
      // Users can only read/write their own documents
      allow read, write: if request.auth != null && 
                           request.auth.uid == resource.data.user_id;
      allow create: if request.auth != null && 
                      request.auth.uid == request.resource.data.user_id;
    }
  }
}
```

### GCS IAM Permissions
```yaml
# Service account permissions
roles:
  - roles/storage.objectCreator  # For uploading files
  - roles/storage.objectViewer   # For reading files
  - roles/datastore.user         # For Firestore access
```

## 7. Environment Variables

**.env.local** (Web App):
```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
GOOGLE_CLOUD_PROJECT_ID=your_project_id
GCS_BUCKET_NAME=compliance-documents-prod
```

**Colab Secrets** (Google Colab):
```python
from google.colab import userdata
service_account_json = userdata.get('FIREBASE_SERVICE_ACCOUNT')
```

## 8. Testing Checklist

- [ ] Upload PDF file → Check GCS bucket
- [ ] Verify Firestore record created with status=UPLOADED
- [ ] Run Colab worker → Check status changes to PROCESSING
- [ ] Verify AI classification appears in Firestore
- [ ] Check Document Library UI updates in real-time
- [ ] Test file download with signed URLs
- [ ] Test error handling (corrupt files, unsupported types)
- [ ] Verify security rules (users can't access others' docs)

## 9. Deployment

### Production Checklist
1. Set up GCS bucket with proper IAM
2. Deploy Firestore indexes
3. Deploy API routes to production
4. Configure Cloud Scheduler for Colab worker
5. Set up monitoring and logging
6. Configure signed URL expiration policy
7. Set up backup strategy for GCS files

## 10. Future Enhancements

- **Batch Processing**: Process multiple files concurrently
- **Advanced AI**: Fine-tune model on compliance-specific documents
- **OCR Support**: Extract text from scanned documents
- **Multi-language**: Support non-English documents
- **Version Control**: Track document revisions
- **Automatic Tagging**: Extract key entities and dates
- **Compliance Scoring**: Assess document completeness

---

## Quick Start Commands

**Install Dependencies**:
```bash
npm install @google-cloud/storage firebase-admin
```

**Create Service Account**:
```bash
gcloud iam service-accounts create compliance-worker \
  --display-name="Compliance Document Worker"

gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
  --member="serviceAccount:compliance-worker@YOUR_PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/storage.objectAdmin"
```

**Download Service Account Key**:
```bash
gcloud iam service-accounts keys create service-account-key.json \
  --iam-account=compliance-worker@YOUR_PROJECT_ID.iam.gserviceaccount.com
```

Upload `service-account-key.json` to Colab notebook for authentication.
