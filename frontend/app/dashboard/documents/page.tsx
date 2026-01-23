"use client";

import React, { useState, useRef } from "react";
import { useDocuments, DocumentData } from "./useDocuments";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card"; // Assuming Card exports Card, CardHeader, CardContent etc. or just Card acting as wrapper
// If Card component is simple, we might need to adjust imports. 
// I'll assume standard shadcn-like structure or basic wrapper.
// Given file size 866 bytes, it's likely a simple component. I'll check imports if it fails.
// For now I'll use standard Tailwind for layout.

export default function DocumentLibraryPage() {
  // Inside default function DocumentLibraryPage() {
  const supabase = createClient();
  const { documents, loading, user } = useDocuments();
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setUploading(true);
    try {
      // 1. Upload to Supabase Storage
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}_${file.name}`; // Unique path

      // Note: We are using the web client here which respects RLS policies.
      // Ensure your Storage RLS policies allow authenticated users to upload to 'documents' bucket.
      const { data: uploadData, error: uploadError } = await supabase
        .storage
        .from('documents')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // 2. Create Database Record
      const { data: docData, error: dbError } = await supabase
        .from('user_documents')
        .insert({
          user_id: user.id,
          file_name: file.name,
          file_type: fileExt || 'unknown',
          file_size: file.size,
          status: 'UPLOADED',
          storage_path: uploadData.path,
          uploaded_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (dbError) throw dbError;

      // Success - Realtime listener will automatically update the list if hook is set up correctly
      // Or we can manually refresh if needed, but useDocuments likely handles realtime or revalidation
      // We'll trust the existing hook for now, or the user might need to refresh.

    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload document: " + (error instanceof Error ? error.message : String(error)));
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PROCESSED': return 'bg-green-100 text-green-800 border-green-200';
      case 'PROCESSING': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'FAILED': return 'bg-red-100 text-red-800 border-red-200';
      case 'NEEDS_REVIEW': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Document Library</h1>
          <p className="text-slate-400">Manage and analyze your compliance documents.</p>
        </div>
        <div>
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            onChange={handleFileChange}
            accept=".pdf,.docx,.doc,.txt"
          />
          <Button onClick={handleUploadClick} disabled={uploading} className="bg-indigo-600 hover:bg-indigo-700 text-white">
            {uploading ? 'Uploading...' : 'Upload New Document'}
          </Button>
        </div>
      </div>

      <Card className="p-0 overflow-hidden border-slate-800 bg-slate-900/50 backdrop-blur">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-400">
            <thead className="bg-slate-900/80 text-xs uppercase text-slate-300">
              <tr>
                <th scope="col" className="px-6 py-4 font-medium">File Name</th>
                <th scope="col" className="px-6 py-4 font-medium">Classification</th>
                <th scope="col" className="px-6 py-4 font-medium">Status</th>
                <th scope="col" className="px-6 py-4 font-medium">Uploaded On</th>
                <th scope="col" className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center">Loading documents...</td>
                </tr>
              ) : documents.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center space-y-3">
                      <div className="text-4xl">📄</div>
                      <p className="text-lg font-medium text-slate-300">No documents yet</p>
                      <p className="text-slate-500">Upload your first document to get started</p>
                    </div>
                  </td>
                </tr>
              ) : (
                documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-200">
                      <div className="flex items-center gap-3">
                        <span className="uppercase text-xs font-bold text-slate-500 border border-slate-700 px-1.5 py-0.5 rounded">
                          {doc.file_type || 'FILE'}
                        </span>
                        {doc.file_name}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {doc.ai_classification ? (
                        <div className="flex flex-col">
                          <span className="text-slate-200">{doc.ai_classification}</span>
                          {doc.ai_confidence && (
                            <span className="text-xs text-slate-500">
                              {(doc.ai_confidence * 100).toFixed(1)}% confidence
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-slate-500 italic">Analyzing...</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(doc.status)}`}>
                        {doc.status.replace('_', ' ')}
                      </span>
                      {doc.error_message && (
                        <p className="text-xs text-red-400 mt-1 max-w-[200px] truncate" title={doc.error_message}>
                          {doc.error_message}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {new Date(doc.uploaded_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {/* TODO: Add Supabase download functionality */}
                      <span className="text-slate-600 text-xs">View</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
