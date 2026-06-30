from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from sqlalchemy.orm import Session, selectinload

from app.database import get_db
from app.models.detection import Detection
from app.models.inspection import Inspection
from app.schemas.inspection_schema import InspectionRead, InspectionResponse
from app.services.inference_service import run_inference
from app.services.opencv_service import annotate_image
from app.utils.file_utils import save_upload, storage_url

router = APIRouter(prefix="/inspections", tags=["inspections"])


@router.post("", response_model=InspectionResponse)
async def create_inspection(
    file: UploadFile = File(...),
    model: str = Form("yolov5"),
    confidence_threshold: float = Form(0.4),
    db: Session = Depends(get_db),
) -> InspectionResponse:
    if model not in {"yolov5", "tfod", "tflite", "tfjs"}:
        raise HTTPException(status_code=400, detail="Unsupported model profile.")
    image_path = await save_upload(file)
    result = run_inference(image_path, model, confidence_threshold)
    output_path = annotate_image(image_path, result.detections)
    avg_confidence = (
        round(sum(item.confidence for item in result.detections) / len(result.detections), 3)
        if result.detections
        else 0
    )

    inspection = Inspection(
        file_name=file.filename or image_path.name,
        original_image_url=storage_url(image_path),
        processed_image_url=storage_url(output_path),
        model_used=result.model_used,
        total_defects=len(result.detections),
        average_confidence=avg_confidence,
        inference_time_ms=result.inference_time_ms,
    )
    db.add(inspection)
    db.flush()

    for item in result.detections:
        db.add(
            Detection(
                inspection_id=inspection.id,
                defect_class=item.defect_class,
                confidence=item.confidence,
                x_min=item.bbox[0],
                y_min=item.bbox[1],
                x_max=item.bbox[2],
                y_max=item.bbox[3],
                severity=item.severity,
            )
        )
    db.commit()
    db.refresh(inspection)

    return InspectionResponse(
        inspection_id=inspection.id,
        model_used=inspection.model_used,
        total_defects=inspection.total_defects,
        average_confidence=inspection.average_confidence,
        inference_time_ms=inspection.inference_time_ms,
        original_image_url=inspection.original_image_url,
        processed_image_url=inspection.processed_image_url or "",
        detections=[
            {
                "class": item.defect_class,
                "confidence": item.confidence,
                "bbox": item.bbox,
                "severity": item.severity,
            }
            for item in result.detections
        ],
    )


@router.get("", response_model=list[InspectionRead])
def list_inspections(defect_type: str | None = None, db: Session = Depends(get_db)) -> list[Inspection]:
    query = db.query(Inspection).options(selectinload(Inspection.detections)).order_by(Inspection.created_at.desc())
    inspections = query.all()
    if defect_type:
        inspections = [
            item for item in inspections if any(d.defect_class == defect_type for d in item.detections)
        ]
    return inspections


@router.get("/{inspection_id}", response_model=InspectionRead)
def get_inspection(inspection_id: int, db: Session = Depends(get_db)) -> Inspection:
    inspection = (
        db.query(Inspection)
        .options(selectinload(Inspection.detections))
        .filter(Inspection.id == inspection_id)
        .first()
    )
    if not inspection:
        raise HTTPException(status_code=404, detail="Inspection not found.")
    return inspection


@router.delete("/{inspection_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_inspection(inspection_id: int, db: Session = Depends(get_db)) -> None:
    inspection = db.query(Inspection).filter(Inspection.id == inspection_id).first()
    if not inspection:
        raise HTTPException(status_code=404, detail="Inspection not found.")
    db.delete(inspection)
    db.commit()
