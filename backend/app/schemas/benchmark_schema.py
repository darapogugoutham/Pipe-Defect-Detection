from datetime import datetime

from pydantic import BaseModel, ConfigDict


class BenchmarkRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    model_name: str
    model_type: str
    map_50: float
    map_50_95: float
    precision_score: float
    recall_score: float
    avg_inference_time_ms: float
    model_size_mb: float
    notes: str | None
    created_at: datetime
