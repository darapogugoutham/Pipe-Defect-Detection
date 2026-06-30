from dataclasses import dataclass
from pathlib import Path
from time import perf_counter

from PIL import Image

from app.utils.class_map import DEFECT_CLASSES, calculate_severity


@dataclass
class InferenceDetection:
    defect_class: str
    confidence: float
    bbox: list[float]
    severity: str


@dataclass
class InferenceResult:
    model_used: str
    inference_time_ms: float
    detections: list[InferenceDetection]


class DemoInferenceAdapter:
    """Deterministic placeholder with the same shape as a model adapter."""

    def predict(self, image_path: Path, model: str, confidence_threshold: float) -> InferenceResult:
        started = perf_counter()
        with Image.open(image_path) as image:
            width, height = image.size

        seed = sum(image_path.name.encode("utf-8")) + int(confidence_threshold * 100)
        candidate_count = 2 + seed % 3
        detections: list[InferenceDetection] = []

        for index in range(candidate_count):
            confidence = min(0.96, 0.58 + ((seed + index * 13) % 38) / 100)
            if confidence < confidence_threshold:
                continue
            defect_class = DEFECT_CLASSES[(seed + index) % len(DEFECT_CLASSES)]
            x_min = width * (0.12 + index * 0.16)
            y_min = height * (0.18 + (index % 2) * 0.24)
            box_width = width * (0.18 + (seed % 4) * 0.025)
            box_height = height * (0.16 + (index % 3) * 0.035)
            bbox = [
                round(max(0, x_min), 1),
                round(max(0, y_min), 1),
                round(min(width - 1, x_min + box_width), 1),
                round(min(height - 1, y_min + box_height), 1),
            ]
            detections.append(
                InferenceDetection(
                    defect_class=defect_class,
                    confidence=round(confidence, 3),
                    bbox=bbox,
                    severity=calculate_severity(defect_class, confidence),
                )
            )

        elapsed = (perf_counter() - started) * 1000
        profile_latency = {"yolov5": 32, "tfod": 58, "tflite": 24, "tfjs": 46}.get(model, 40)
        return InferenceResult(model, round(elapsed + profile_latency, 2), detections)


def run_inference(image_path: Path, model: str, confidence_threshold: float) -> InferenceResult:
    return DemoInferenceAdapter().predict(image_path, model, confidence_threshold)
