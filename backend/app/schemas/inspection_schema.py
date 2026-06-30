from datetime import datetime

from pydantic import BaseModel, ConfigDict

from app.schemas.detection_schema import DetectionRead


class InspectionRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    file_name: str
    original_image_url: str
    processed_image_url: str | None
    model_used: str
    total_defects: int
    average_confidence: float
    inference_time_ms: float
    status: str
    notes: str | None = None
    created_at: datetime
    detections: list[DetectionRead] = []


class InspectionResponse(BaseModel):
    inspection_id: int
    model_used: str
    total_defects: int
    average_confidence: float
    inference_time_ms: float
    original_image_url: str
    processed_image_url: str
    detections: list[dict]
