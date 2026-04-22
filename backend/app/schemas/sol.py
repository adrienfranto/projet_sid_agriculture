from pydantic import BaseModel

class SolBase(BaseModel):
    sol_type: str
    ph: str

class SolCreate(SolBase):
    parcelle_id: int

class Sol(SolBase):
    id: int
    parcelle_id: int

    class Config:
        from_attributes = True
