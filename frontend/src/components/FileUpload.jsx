import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FileUpload = ({ onFileSelect }) => {
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState(null);

    const onDrop = useCallback((acceptedFiles) => {
        const file = acceptedFiles[0];
        if (!file) return;

        if (file.type !== 'application/pdf') {
            setError('Please upload a PDF file');
            return;
        }

        setUploading(true);
        setError(null);

        // Simulate upload progress
        let p = 0;
        const interval = setInterval(() => {
            p += 10;
            setProgress(p);
            if (p >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    setUploading(false);
                    onFileSelect(file);
                }, 500);
            }
        }, 100);
    }, [onFileSelect]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'application/pdf': ['.pdf'] },
        multiple: false
    });

    return (
        <div className="h-full flex flex-col items-center justify-center p-8">
            <AnimatePresence>
                {!uploading ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        {...getRootProps()}
                        className={`w-full max-w-xl p-12 rounded-3xl border-4 text-center cursor-pointer transition-all duration-300 group
                    ${isDragActive
                                ? 'border-blue-500 bg-blue-50/50 scale-102 shadow-xl'
                                : 'border-dashed border-gray-300 hover:border-blue-400 hover:bg-gray-50'
                            }
                    ${error ? 'border-red-300 bg-red-50' : ''}
                `}
                    >
                        <input {...getInputProps()} />
                        <div className="bg-white mx-auto w-20 h-20 rounded-full shadow-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            {error ? <AlertCircle className="w-10 h-10 text-red-500" /> : <Upload className="w-10 h-10 text-blue-600" />}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                            {isDragActive ? "Drop PDF here" : "Upload Document"}
                        </h3>
                        <p className="text-gray-500 mb-6">
                            Drag and drop your PDF here, or click to browse
                        </p>
                        {error && <p className="text-red-500 font-medium">{error}</p>}
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center"
                    >
                        <div className="relative w-32 h-32 mb-6">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="64"
                                    cy="64"
                                    r="58"
                                    stroke="currentColor"
                                    strokeWidth="8"
                                    fill="transparent"
                                    className="text-gray-200"
                                />
                                <circle
                                    cx="64"
                                    cy="64"
                                    r="58"
                                    stroke="currentColor"
                                    strokeWidth="8"
                                    fill="transparent"
                                    strokeLinecap="round"
                                    className="text-blue-600 transition-all duration-300 ease-linear"
                                    strokeDasharray={2 * Math.PI * 58}
                                    strokeDashoffset={2 * Math.PI * 58 * (1 - progress / 100)}
                                />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-blue-600">
                                {progress}%
                            </div>
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">Processing Document...</h3>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default FileUpload;
