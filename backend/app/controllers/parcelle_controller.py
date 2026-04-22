from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session
from ..db.session import get_db
from ..models.parcelle import Parcelle
from ..schemas.parcelle import Parcelle as ParcelleSchema, ParcelleCreate
import io

router = APIRouter(prefix="/parcelle", tags=["Parcelle"])

@router.get("/", response_model=list[ParcelleSchema])
def read_parcelles(db: Session = Depends(get_db), skip: int = 0, limit: int = 100):
    return db.query(Parcelle).offset(skip).limit(limit).all()

@router.post("/", response_model=ParcelleSchema)
def create_parcelle(parcelle: ParcelleCreate, db: Session = Depends(get_db)):
    db_parcelle = Parcelle(**parcelle.dict())
    db.add(db_parcelle)
    db.commit()
    db.refresh(db_parcelle)
    return db_parcelle

@router.put("/{parcelle_id}", response_model=ParcelleSchema)
def update_parcelle(parcelle_id: int, parcelle: ParcelleCreate, db: Session = Depends(get_db)):
    db_parcelle = db.query(Parcelle).filter(Parcelle.id == parcelle_id).first()
    if not db_parcelle:
        raise HTTPException(status_code=404, detail="Parcelle not found")
    for key, value in parcelle.dict().items():
        setattr(db_parcelle, key, value)
    db.commit()
    db.refresh(db_parcelle)
    return db_parcelle

@router.delete("/{parcelle_id}")
def delete_parcelle(parcelle_id: int, db: Session = Depends(get_db)):
    db_parcelle = db.query(Parcelle).filter(Parcelle.id == parcelle_id).first()
    if not db_parcelle:
        raise HTTPException(status_code=404, detail="Parcelle not found")
    db.delete(db_parcelle)
    db.commit()
    return {"message": "Parcelle deleted"}

@router.get("/export")
def export_sipina(db: Session = Depends(get_db)):
    parcelles = db.query(Parcelle).all()
    
    # Format: sol_type	humidite	temperature	pluie	ph	ensoleillement	culture	engrais_kg	distance_eau_km
    # Using tabs (\t) as it is standard for .txt files in SIPINA
    output = io.StringIO()
    header = "sol_type\thumidite\ttemperature\tpluie\tph\tensoleillement\tculture\tengrais_kg\tdistance_eau_km"
    output.write(header + "\n")
    
    for p in parcelles:
        sol = p.sol.sol_type if p.sol else ""
        ph = p.sol.ph if p.sol else ""
        hum = p.climat.humidite if p.climat else ""
        temp = p.climat.temperature if p.climat else ""
        pluie = p.climat.pluie if p.climat else ""
        ens = p.climat.ensoleillement if p.climat else ""
        cult = p.culture.culture if p.culture else ""
        eng = p.culture.engrais_kg if p.culture else 0.0
        dist = p.distance_eau_km
        
        line = f"{sol}\t{hum}\t{temp}\t{pluie}\t{ph}\t{ens}\t{cult}\t{eng}\t{dist}"
        output.write(line + "\n")
    
    content = output.getvalue()
    output.close()
    
    return Response(
        content=content,
        media_type="text/plain",
        headers={"Content-Disposition": 'attachment; filename="export_sipina.txt"'}
    )
