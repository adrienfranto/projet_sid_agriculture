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

@router.put("/{climat_id}", response_model=ClimatSchema)
def update_climat(climat_id: int, climat: ClimatCreate, db: Session = Depends(get_db)):
    db_climat = db.query(Climat).filter(Climat.id == climat_id).first()
    if not db_climat:
        raise HTTPException(status_code=404, detail="Climat not found")
    for key, value in climat.dict().items():
        setattr(db_climat, key, value)
    db.commit()
    db.refresh(db_climat)
    return db_climat

@router.delete("/{climat_id}")
def delete_climat(climat_id: int, db: Session = Depends(get_db)):
    db_climat = db.query(Climat).filter(Climat.id == climat_id).first()
    if not db_climat:
        raise HTTPException(status_code=404, detail="Climat not found")
    db.delete(db_climat)
    db.commit()
    return {"message": "Climat deleted"}
