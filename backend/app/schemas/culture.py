from pydantic import BaseModel

class CultureBase(BaseModel):
    culture: str
    engrais_kg: float

class CultureCreate(CultureBase):
    parcelle_id: int

class Culture(CultureBase):
    id: int
    parcelle_id: int

    class Config:
        from_attributes = True
