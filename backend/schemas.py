from pydantic import BaseModel
from typing import Optional, Any
from datetime import datetime

class DocumentBase(BaseModel):
    filename: str

class DocumentCreate(DocumentBase):
    pass

class DocumentResponse(DocumentBase):
    id: int
    upload_date: datetime
    extracted_data: Optional[Any] = None

    class Config:
        from_attributes = True
