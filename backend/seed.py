import sys
import os

# Add the current directory to sys.path to import from app
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), ".")))

from app.db.session import SessionLocal, engine, Base
from app.models.parcelle import Parcelle
from app.models.sol import Sol
from app.models.climat import Climat
from app.models.culture import Culture

DATA_RAW = """argileux,elevee,chaude,forte,neutre,faible,riz,124.8,0.14
limoneux,moyenne,temperee,moyenne,neutre,moyen,mais,76.5,1.06
sableux,faible,chaude,faible,neutre,fort,manioc,49.5,3.71
argileux,elevee,temperee,forte,acide,faible,riz,142.5,0.22
limoneux,moyenne,temperee,moyenne,neutre,moyen,haricot,22.7,0.57
sableux,faible,chaude,faible,neutre,fort,patate_douce,38.7,3.02
argileux,elevee,temperee,forte,acide,faible,riz,81.9,0.38
limoneux,moyenne,fraiche,moyenne,neutre,moyen,mais,99.0,1.86
sableux,faible,chaude,faible,neutre,moyen,arachide,15.5,3.36
argileux,elevee,temperee,forte,acide,faible,riz,136.7,0.11
argileux,elevee,chaude,forte,neutre,faible,riz,136.4,1.08
limoneux,moyenne,temperee,moyenne,neutre,moyen,mais,80.4,0.89
sableux,faible,chaude,faible,neutre,fort,manioc,58.3,2.35
argileux,elevee,temperee,forte,acide,faible,riz,86.5,0.24
limoneux,moyenne,temperee,moyenne,neutre,moyen,haricot,35.4,2.01
sableux,faible,chaude,faible,neutre,fort,patate_douce,62.3,3.92
argileux,elevee,temperee,forte,acide,faible,riz,117.5,1.46
limoneux,moyenne,fraiche,moyenne,neutre,moyen,mais,82.7,1.88
sableux,faible,chaude,faible,neutre,moyen,arachide,30.7,3.47
argileux,elevee,temperee,forte,acide,faible,riz,140.3,0.91
argileux,elevee,chaude,forte,neutre,faible,riz,129.3,0.16
limoneux,moyenne,temperee,moyenne,neutre,moyen,mais,73.7,1.22
sableux,faible,chaude,faible,neutre,fort,manioc,23.2,1.93
argileux,elevee,temperee,forte,acide,faible,riz,87.1,0.49
limoneux,moyenne,temperee,moyenne,neutre,moyen,haricot,29.1,1.41
sableux,faible,chaude,faible,neutre,fort,patate_douce,44.8,1.84
argileux,elevee,temperee,forte,acide,faible,riz,98.7,1.41
limoneux,moyenne,fraiche,moyenne,neutre,moyen,mais,98.9,2.02
sableux,faible,chaude,faible,neutre,moyen,arachide,14.3,3.92
argileux,elevee,temperee,forte,acide,faible,riz,91.4,0.63
argileux,elevee,chaude,forte,neutre,faible,riz,149.3,1.0
limoneux,moyenne,temperee,moyenne,neutre,moyen,mais,93.4,2.21
sableux,faible,chaude,faible,neutre,fort,manioc,53.7,4.1
argileux,elevee,temperee,forte,acide,faible,riz,96.0,0.14
limoneux,moyenne,temperee,moyenne,neutre,moyen,haricot,19.5,1.17
sableux,faible,chaude,faible,neutre,fort,patate_douce,38.4,4.77
argileux,elevee,temperee,forte,acide,faible,riz,141.3,0.54
limoneux,moyenne,fraiche,moyenne,neutre,moyen,mais,99.3,1.49
sableux,faible,chaude,faible,neutre,moyen,arachide,32.9,2.84
argileux,elevee,temperee,forte,acide,faible,riz,98.5,0.45
argileux,elevee,chaude,forte,neutre,faible,riz,119.3,0.47
limoneux,moyenne,temperee,moyenne,neutre,moyen,mais,95.1,2.74
sableux,faible,chaude,faible,neutre,fort,manioc,36.0,1.88
argileux,elevee,temperee,forte,acide,faible,riz,149.8,0.81
limoneux,moyenne,temperee,moyenne,neutre,moyen,haricot,12.7,0.62
sableux,faible,chaude,faible,neutre,fort,patate_douce,34.4,3.51
argileux,elevee,temperee,forte,acide,faible,riz,135.4,0.69
limoneux,moyenne,fraiche,moyenne,neutre,moyen,mais,63.8,1.45
sableux,faible,chaude,faible,neutre,moyen,arachide,34.9,3.12
argileux,elevee,temperee,forte,acide,faible,riz,148.0,1.31
argileux,elevee,chaude,forte,neutre,faible,riz,80.8,1.11
limoneux,moyenne,temperee,moyenne,neutre,moyen,mais,100.9,1.84
sableux,faible,chaude,faible,neutre,fort,manioc,30.7,3.56
argileux,elevee,temperee,forte,acide,faible,riz,87.8,0.71
limoneux,moyenne,temperee,moyenne,neutre,moyen,haricot,23.6,2.88
sableux,faible,chaude,faible,neutre,fort,patate_douce,65.0,2.05
argileux,elevee,temperee,forte,acide,faible,riz,115.0,0.35
limoneux,moyenne,fraiche,moyenne,neutre,moyen,mais,114.8,2.68
sableux,faible,chaude,faible,neutre,moyen,arachide,17.5,3.56
argileux,elevee,temperee,forte,acide,faible,riz,122.6,0.31"""

def seed():
    db = SessionLocal()
    # Create tables
    Base.metadata.create_all(bind=engine)
    
    # Check if already seeded
    if db.query(Parcelle).first():
        print("Database already seeded.")
        db.close()
        return

    lines = DATA_RAW.strip().split("\n")
    for line in lines:
        parts = line.split(",")
        if len(parts) != 9:
            continue
            
        sol_type, hum, temp, pluie, ph, ens, cult, eng, dist = parts
        
        # Create Parcelle
        parcelle = Parcelle(distance_eau_km=float(dist))
        db.add(parcelle)
        db.commit()
        db.refresh(parcelle)
        
        # Create Sol
        sol = Sol(parcelle_id=parcelle.id, sol_type=sol_type, ph=ph)
        db.add(sol)
        
        # Create Climat
        climat = Climat(
            parcelle_id=parcelle.id,
            humidite=hum,
            temperature=temp,
            pluie=pluie,
            ensoleillement=ens
        )
        db.add(climat)
        
        # Create Culture
        culture = Culture(
            parcelle_id=parcelle.id,
            culture=cult,
            engrais_kg=float(eng)
        )
        db.add(culture)
        
    db.commit()
    db.close()
    print("Database seeded successfully.")

if __name__ == "__main__":
    seed()
