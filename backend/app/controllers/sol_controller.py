from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..db.session import get_db
from ..models.sol import Sol
from ..schemas.sol import Sol as SolSchema, SolCreate

router = APIRouter(prefix="/sol", tags=["Sol"])

@router.get("/", response_model=list[SolSchema])
def read_sols(db: Session = Depends(get_db), skip: int = 0, limit: int = 100):
    return db.query(Sol).offset(skip).limit(limit).all()

@router.post("/", response_model=SolSchema)
def create_sol(sol: SolCreate, db: Session = Depends(get_db)):
    db_sol = Sol(**sol.dict())
    db.add(db_sol)
    db.commit()
    db.refresh(db_sol)
    return db_sol

@router.put("/{sol_id}", response_model=SolSchema)
def update_sol(sol_id: int, sol: SolCreate, db: Session = Depends(get_db)):
    db_sol = db.query(Sol).filter(Sol.id == sol_id).first()
    if not db_sol:
        raise HTTPException(status_code=404, detail="Sol not found")
    for key, value in sol.dict().items():
        setattr(db_sol, key, value)
    db.commit()
    db.refresh(db_sol)
    return db_sol

@router.delete("/{sol_id}")
def delete_sol(sol_id: int, db: Session = Depends(get_db)):
    db_sol = db.query(Sol).filter(Sol.id == sol_id).first()
    if not db_sol:
        raise HTTPException(status_code=404, detail="Sol not found")
    db.delete(db_sol)
    db.commit()
    return {"message": "Sol deleted"}
