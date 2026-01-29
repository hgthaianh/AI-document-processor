from fastapi import FastAPI, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
import crud, models, schemas, database
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os
import uuid

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="AI Document Processor")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def read_root():
    return {"message": "AI Document Processor API is running"}

@app.post("/upload", response_model=schemas.DocumentResponse)
async def upload_file(file: UploadFile = File(...), db: Session = Depends(get_db)):
    # Save file
    file_id = str(uuid.uuid4())
    file_extension = os.path.splitext(file.filename)[1]
    saved_filename = f"{file_id}{file_extension}"
    file_path = f"uploads/{saved_filename}"
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # Simulate Metadata Extraction
    # In a real app, you'd process the file content here
    extracted_data = {
        "document_type": "Invoice" if "invoice" in file.filename.lower() else "General Document",
        "file_size": f"{file.size / 1024:.2f} KB" if file.size else "Unknown",
        "page_count": 1, # Placeholder
        "confidence_score": 0.95,
        "summary": f"This is a processed document named {file.filename}."
    }
    
    document_data = schemas.DocumentCreate(filename=file.filename)
    return crud.create_document(db=db, document=document_data, file_path=file_path, extracted_data=extracted_data)

@app.get("/documents/{document_id}", response_model=schemas.DocumentResponse)
def read_document(document_id: int, db: Session = Depends(get_db)):
    db_document = crud.get_document(db, document_id=document_id)
    if db_document is None:
        raise HTTPException(status_code=404, detail="Document not found")
    return db_document
