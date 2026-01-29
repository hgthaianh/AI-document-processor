from sqlalchemy.orm import Session
import models, schemas
import json

def get_document(db: Session, document_id: int):
    return db.query(models.Document).filter(models.Document.id == document_id).first()

def create_document(db: Session, document: schemas.DocumentCreate, file_path: str, extracted_data: dict):
    db_document = models.Document(
        filename=document.filename,
        file_path=file_path,
        extracted_data=extracted_data
    )
    db.add(db_document)
    db.commit()
    db.refresh(db_document)
    return db_document
