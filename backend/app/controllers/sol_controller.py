from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..db.session import get_db
from ..models.sol import Sol
from ..schemas.sol import Sol as SolSchema, SolCreate

router = APIRouter(prefix="/sol", tags=["Sol"])

@router.get("/", response_model=list[SolSchema])
def read_sols(db: Session = Depends(get_db)):
    return db.query(Sol).all()
