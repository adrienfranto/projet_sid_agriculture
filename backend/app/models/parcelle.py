from sqlalchemy import Column, Integer, Float
from sqlalchemy.orm import relationship
from ..db.session import Base

class Parcelle(Base):
    __tablename__ = "parcelle"

    id = Column(Integer, primary_key=True, index=True)
    distance_eau_km = Column(Float)

    sol = relationship("Sol", back_populates="parcelle", uselist=False)
    climat = relationship("Climat", back_populates="parcelle", uselist=False)
    culture = relationship("Culture", back_populates="parcelle", uselist=False)
