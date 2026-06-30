from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.api import dashboard_routes, inspection_routes, model_routes, report_routes
from app.config import get_settings
from app.database import init_db

settings = get_settings()

app = FastAPI(title=settings.app_name, version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/storage", StaticFiles(directory=settings.storage_dir), name="storage")
app.include_router(inspection_routes.router, prefix="/api")
app.include_router(model_routes.router, prefix="/api")
app.include_router(report_routes.router, prefix="/api")
app.include_router(dashboard_routes.router, prefix="/api")
init_db()


@app.on_event("startup")
def on_startup() -> None:
    init_db()


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": settings.app_name}
