import os
import time
from google.cloud import firestore, storage
from google.oauth2 import service_account
from datetime import datetime
import PyPDF2
import docx
import io

# Initialize clients
# Ensure service-account-key.json is present in the same directory or provide path
if os.path.exists('service-account-key.json'):
    credentials = service_account.Credentials.from_service_account_file('service-account-key.json')
    db = firestore.Client(credentials=credentials)
    storage_client = storage.Client(credentials=credentials)
else:
    print("Warning: service-account-key.json not found. Using default credentials if available.")
    db = firestore.Client()
    storage_client = storage.Client()

bucket = storage_client.bucket('compliance-documents-prod')

# Load your AI model (example using Hugging Face)
try:
    from transformers import pipeline
    print("Loading AI model...")
    classifier = pipeline("zero-shot-classification", model="facebook/bart-large-mnli")
    print("AI model loaded.")
except ImportError:
    print("Transformers library not found. Please pip install transformers torch")
    classifier = None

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
    try:
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text() or ""
        return text[:5000]  # Limit to first 5000 chars
    except Exception as e:
        print(f"Error extracting PDF text: {e}")
        return ""

def extract_text_from_docx(file_bytes):
    """Extract text from DOCX file"""
    try:
        doc = docx.Document(io.BytesIO(file_bytes))
        text = "\n".join([para.text for para in doc.paragraphs])
        return text[:5000]
    except Exception as e:
        print(f"Error extracting DOCX text: {e}")
        return ""

def classify_document(text):
    """Classify document using AI model"""
    if not classifier:
        return {"classification": "Unknown (Model missing)", "confidence": 0.0}
        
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
            
            # Check if docs is empty (it's a generator or list)
            docs_list = list(docs)
            
            if not docs_list:
                # print("⏳ No documents to process. Waiting...")
                time.sleep(30)  # Check every 30 seconds
                continue
            
            for doc in docs_list:
                doc_data = doc.to_dict()
                doc_id = doc.id
                
                print(f"\n📄 Processing: {doc_data.get('file_name', 'Unknown')}")
                
                # 2. Update status to PROCESSING
                doc.reference.update({
                    'status': 'PROCESSING',
                    'processing_started_at': firestore.SERVER_TIMESTAMP
                })
                
                try:
                    # 3. Download file from GCS
                    gcs_path = doc_data.get('gcs_storage_path', '').replace('gs://compliance-documents-prod/', '')
                    if not gcs_path:
                         raise ValueError("No GCS path found")
                         
                    blob = bucket.blob(gcs_path)
                    file_bytes = blob.download_as_bytes()
                    
                    # 4. Extract text based on file type
                    file_type = doc_data.get('file_type', '').lower()
                    if 'pdf' in file_type:
                        text = extract_text_from_pdf(file_bytes)
                    elif file_type in ['docx', 'doc']:
                        text = extract_text_from_docx(file_bytes)
                    else:
                        text = "Unsupported file type text content placeholder" 
                        print(f"Warning: Unsupported file type {file_type}")
                    
                    if not text:
                         text = "Empty document"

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
