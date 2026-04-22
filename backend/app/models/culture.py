from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from ..db.session import Base

class Culture(Base):
    __tablename__ = "culture"

    id = Column(Integer, primary_key=True, index=True)
    parcelle_id = Column(Integer, ForeignKey("parcelle.id"))
    culture = Column(String)
    engrais_kg = Column(Float)

    parcelle = relationship("Parcelle", back_populates="culture")
