import React, { useEffect, useRef, useState } from 'react';
import * as pdfjs from 'pdfjs-dist';

// Set worker source
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const PDFPreview = ({ file }) => {
    const canvasRef = useRef(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!file) return;

        const loadPdf = async () => {
            setLoading(true);
            try {
                const arrayBuffer = await file.arrayBuffer();
                const loadingTask = pdfjs.getDocument(arrayBuffer);
                const pdf = await loadingTask.promise;

                const page = await pdf.getPage(1);
                const viewport = page.getViewport({ scale: 1.5 });

                const canvas = canvasRef.current;
                if (canvas) {
                    const context = canvas.getContext('2d');
                    canvas.height = viewport.height;
                    canvas.width = viewport.width;

                    const renderContext = {
                        canvasContext: context,
                        viewport: viewport,
                    };
                    await page.render(renderContext).promise;
                }
            } catch (error) {
                console.error("Error loading PDF", error);
            } finally {
                setLoading(false);
            }
        };

        loadPdf();
    }, [file]);

    return (
        <div className="flex justify-center min-h-full">
            {loading ? (
                <div className="flex items-center justify-center p-10">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            ) : (
                <canvas ref={canvasRef} className="shadow-lg max-w-full h-auto bg-white" />
            )}
        </div>
    );
};
export default PDFPreview;
