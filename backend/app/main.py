from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .db.session import engine, Base
# Import models to ensure they are registered with Base.metadata
from .models import parcelle, climat, sol, culture
from .controllers import parcelle_controller, climat_controller, sol_controller, culture_controller

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Agricultural Data Management API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(parcelle_controller.router)
app.include_router(climat_controller.router)
app.include_router(sol_controller.router)
app.include_router(culture_controller.router)

@app.get("/")
def root():
    return {"message": "Welcome to Agricultural Data Management API"}
