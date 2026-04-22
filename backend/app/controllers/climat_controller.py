from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..db.session import get_db
from ..models.climat import Climat
from ..schemas.climat import Climat as ClimatSchema, ClimatCreate

router = APIRouter(prefix="/climat", tags=["Climat"])

@router.get("/", response_model=list[ClimatSchema])
def read_climats(db: Session = Depends(get_db)):
    return db.query(Climat).all()

@router.post("/", response_model=ClimatSchema)
def create_climat(data: ClimatCreate, db: Session = Depends(get_db)):
    db_climat = Climat(**data.dict())
    db.add(db_climat)
    db.commit()
    db.refresh(db_climat)
    return db_climat
