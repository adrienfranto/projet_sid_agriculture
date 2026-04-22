from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..db.session import get_db
from ..models.culture import Culture
from ..schemas.culture import Culture as CultureSchema, CultureCreate

router = APIRouter(prefix="/culture", tags=["Culture"])

@router.get("/", response_model=list[CultureSchema])
def read_cultures(db: Session = Depends(get_db)):
    return db.query(Culture).all()
