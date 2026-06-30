from datetime import datetime

from sqlalchemy import DateTime, Float, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class ModelBenchmark(Base):
    __tablename__ = "model_benchmarks"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    model_name: Mapped[str] = mapped_column(String(100), nullable=False)
    model_type: Mapped[str] = mapped_column(String(100), nullable=False)
    map_50: Mapped[float] = mapped_column(Float, default=0)
    map_50_95: Mapped[float] = mapped_column(Float, default=0)
    precision_score: Mapped[float] = mapped_column(Float, default=0)
    recall_score: Mapped[float] = mapped_column(Float, default=0)
    avg_inference_time_ms: Mapped[float] = mapped_column(Float, default=0)
    model_size_mb: Mapped[float] = mapped_column(Float, default=0)
    notes: Mapped[str] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
