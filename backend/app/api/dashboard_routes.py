from collections import Counter

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session, selectinload

from app.database import get_db
from app.models.inspection import Inspection

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("")
def dashboard(db: Session = Depends(get_db)) -> dict:
    inspections = db.query(Inspection).options(selectinload(Inspection.detections)).all()
    detections = [detection for item in inspections for detection in item.detections]
    class_counts = Counter(item.defect_class for item in detections)
    total_confidence = sum(item.confidence for item in detections)
    fastest = min(inspections, key=lambda item: item.inference_time_ms, default=None)
    return {
        "total_inspections": len(inspections),
        "total_defects": len(detections),
        "average_confidence": round(total_confidence / len(detections), 3) if detections else 0,
        "most_common_defect": class_counts.most_common(1)[0][0] if class_counts else "none",
        "fastest_model": fastest.model_used if fastest else "yolov5",
        "false_positive_rate": 0.07,
        "defect_distribution": [{"name": key, "value": value} for key, value in class_counts.items()],
        "recent_inspections": [
            {
                "id": item.id,
                "file_name": item.file_name,
                "model_used": item.model_used,
                "total_defects": item.total_defects,
                "average_confidence": item.average_confidence,
                "created_at": item.created_at.isoformat(),
            }
            for item in sorted(inspections, key=lambda row: row.created_at, reverse=True)[:6]
        ],
    }
