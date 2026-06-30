from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.benchmark import ModelBenchmark
from app.schemas.benchmark_schema import BenchmarkRead

router = APIRouter(prefix="/models", tags=["models"])

SEED_BENCHMARKS = [
    ("YOLOv5s", "yolov5", 0.86, 0.61, 0.88, 0.81, 32.4, 14.1, "Fastest backend profile for real-time inspection."),
    ("SSD MobileNet V2 FPNLite", "tfod", 0.79, 0.52, 0.82, 0.76, 58.7, 18.6, "Good TensorFlow baseline and TFLite export path."),
    ("TFLite Edge", "tflite", 0.75, 0.47, 0.80, 0.71, 24.8, 6.2, "Smallest edge/mobile deployment option."),
    ("TFJS Browser", "tfjs", 0.71, 0.44, 0.77, 0.69, 46.5, 8.8, "Useful for browser-only demos without backend inference."),
]


def ensure_seed_benchmarks(db: Session) -> None:
    if db.query(ModelBenchmark).count():
        return
    for row in SEED_BENCHMARKS:
        db.add(
            ModelBenchmark(
                model_name=row[0],
                model_type=row[1],
                map_50=row[2],
                map_50_95=row[3],
                precision_score=row[4],
                recall_score=row[5],
                avg_inference_time_ms=row[6],
                model_size_mb=row[7],
                notes=row[8],
            )
        )
    db.commit()


@router.get("/benchmarks", response_model=list[BenchmarkRead])
def get_benchmarks(db: Session = Depends(get_db)) -> list[ModelBenchmark]:
    ensure_seed_benchmarks(db)
    return db.query(ModelBenchmark).order_by(ModelBenchmark.avg_inference_time_ms.asc()).all()
