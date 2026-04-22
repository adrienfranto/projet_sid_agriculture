from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..db.session import get_db
from ..models.culture import Culture
from ..schemas.culture import Culture as CultureSchema, CultureCreate

router = APIRouter(prefix="/culture", tags=["Culture"])

@router.get("/", response_model=list[CultureSchema])
def read_cultures(db: Session = Depends(get_db)):
    return db.query(Culture).all()

@router.post("/", response_model=CultureSchema)
def create_culture(culture: CultureCreate, db: Session = Depends(get_db)):
    db_culture = Culture(**culture.dict())
    db.add(db_culture)
    db.commit()
    db.refresh(db_culture)
    return db_culture

@router.put("/{culture_id}", response_model=CultureSchema)
def update_culture(culture_id: int, culture: CultureCreate, db: Session = Depends(get_db)):
    db_culture = db.query(Culture).filter(Culture.id == culture_id).first()
    if not db_culture:
        raise HTTPException(status_code=404, detail="Culture not found")
    for key, value in culture.dict().items():
        setattr(db_culture, key, value)
    db.commit()
    db.refresh(db_culture)
    return db_culture

@router.delete("/{culture_id}")
def delete_culture(culture_id: int, db: Session = Depends(get_db)):
    db_culture = db.query(Culture).filter(Culture.id == culture_id).first()
    if not db_culture:
        raise HTTPException(status_code=404, detail="Culture not found")
    db.delete(db_culture)
    db.commit()
    return {"message": "Culture deleted"}
