from pydantic import BaseModel

class ClimatBase(BaseModel):
    humidite: str
    temperature: str
    pluie: str
    ensoleillement: str

class ClimatCreate(ClimatBase):
    parcelle_id: int

class Climat(ClimatBase):
    id: int
    parcelle_id: int

    class Config:
        from_attributes = True
