from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from ..db.session import Base

class Climat(Base):
    __tablename__ = "climat"

    id = Column(Integer, primary_key=True, index=True)
    parcelle_id = Column(Integer, ForeignKey("parcelle.id"))
    humidite = Column(String)
    temperature = Column(String)
    pluie = Column(String)
    ensoleillement = Column(String)

    parcelle = relationship("Parcelle", back_populates="climat")
