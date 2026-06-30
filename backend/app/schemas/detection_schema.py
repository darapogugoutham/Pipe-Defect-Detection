from datetime import datetime

from pydantic import BaseModel, ConfigDict


class DetectionRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    defect_class: str
    confidence: float
    x_min: float
    y_min: float
    x_max: float
    y_max: float
    severity: str
    created_at: datetime


class DetectionResult(BaseModel):
    defect_class: str
    confidence: float
    bbox: list[float]
    severity: str
