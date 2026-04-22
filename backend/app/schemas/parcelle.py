from pydantic import BaseModel
from typing import Optional
from .sol import Sol
from .climat import Climat
from .culture import Culture

class ParcelleBase(BaseModel):
    distance_eau_km: float

class ParcelleCreate(ParcelleBase):
    pass

class Parcelle(ParcelleBase):
    id: int
    sol: Optional[Sol]
    climat: Optional[Climat]
    culture: Optional[Culture]

    class Config:
        from_attributes = True
