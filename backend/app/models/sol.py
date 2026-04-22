from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from ..db.session import Base

class Sol(Base):
    __tablename__ = "sol"

    id = Column(Integer, primary_key=True, index=True)
    parcelle_id = Column(Integer, ForeignKey("parcelle.id"))
    sol_type = Column(String)
    ph = Column(String)

    parcelle = relationship("Parcelle", back_populates="sol")
