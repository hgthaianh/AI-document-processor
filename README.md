# AI Document Processor

A modern SaaS-style AI Document Processor application. Upload PDF documents to preview them and extract metadata automatically.

## Tech Stack
- **Backend**: FastAPI, SQLAlchemy, PostgreSQL
- **Frontend**: React, Vite, Tailwind CSS
- **Tools**: React Dropzone, PDF.js, Framer Motion, Lucide React

## Features
- **Modern UI**: Split-screen layout, drag-and-drop animations, circular progress bar.
- **PDF Preview**: Built-in PDF viewer using `pdfjs-dist`.
- **Metadata Extraction**: Mock extraction of document details (Filename, Size, Type).
- **History**: Uploads are saved to `backend/uploads`.

## Setup Instructions

### Prerequisites
- Node.js & npm
- Python 3.8+
- PostgreSQL (Optional for dev, currently configured for placeholder)

### Backend
1. Navigate to backend:
   ```bash
   cd backend
   ```
2. Create virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run server:
   ```bash
   uvicorn main:app --reload
   ```
   Server will start at `http://localhost:8000`.

### Frontend
1. Navigate to frontend:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
   App will start at `http://localhost:5173`.

## usage
1. Open the frontend URL.
2. Drag and drop a PDF file into the upload area.
3. Watch the progress animation.
4. View the PDF on the left and extracted metadata on the right.
