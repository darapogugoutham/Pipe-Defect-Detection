from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, selectinload

from app.database import get_db
from app.models.inspection import Inspection
from app.services.report_service import build_report

router = APIRouter(prefix="/reports", tags=["reports"])


@router.get("/{inspection_id}")
def get_report(inspection_id: int, db: Session = Depends(get_db)) -> dict:
    inspection = (
        db.query(Inspection)
        .options(selectinload(Inspection.detections))
        .filter(Inspection.id == inspection_id)
        .first()
    )
    if not inspection:
        raise HTTPException(status_code=404, detail="Inspection not found.")
    return build_report(inspection)
