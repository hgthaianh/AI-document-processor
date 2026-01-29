import React, { useState } from 'react';
import Layout from './components/Layout';
import FileUpload from './components/FileUpload';
import PDFPreview from './components/PDFPreview';
import MetadataForm from './components/MetadataForm';
import { uploadFile } from './services/api';

function App() {
  const [file, setFile] = useState(null);
  const [metadata, setMetadata] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileSelect = async (selectedFile) => {
    setFile(selectedFile);
    setLoading(true);
    try {
      const data = await uploadFile(selectedFile);
      setMetadata(data.extracted_data);
    } catch (error) {
      console.error("Upload failed", error);
      alert("Failed to upload file. Ensure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      {!file ? (
        <FileUpload onFileSelect={handleFileSelect} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-10rem)]">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
              <h2 className="font-semibold text-gray-700">PDF Preview</h2>
              <button onClick={() => { setFile(null); setMetadata(null); }} className="text-sm text-red-600 hover:text-red-700">Remove File</button>
            </div>
            <div className="flex-1 overflow-auto p-4 bg-gray-100">
              <PDFPreview file={file} />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h2 className="font-semibold text-gray-700">Extracted Metadata</h2>
            </div>
            <div className="flex-1 overflow-auto p-6 relative">
              {loading && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              )}
              <MetadataForm metadata={metadata} />
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default App;
