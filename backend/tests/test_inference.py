from pathlib import Path

from PIL import Image

from app.services.inference_service import run_inference
from app.services.opencv_service import annotate_image


def test_demo_inference_returns_valid_boxes(tmp_path: Path):
    image_path = tmp_path / "pipe.jpg"
    Image.new("RGB", (640, 360), "#1d2730").save(image_path)

    result = run_inference(image_path, "yolov5", 0.4)

    assert result.model_used == "yolov5"
    assert result.inference_time_ms > 0
    assert result.detections
    for detection in result.detections:
        x_min, y_min, x_max, y_max = detection.bbox
        assert 0 <= x_min < x_max <= 639
        assert 0 <= y_min < y_max <= 359


def test_annotation_creates_output_image(tmp_path: Path):
    image_path = tmp_path / "pipe.jpg"
    Image.new("RGB", (320, 240), "#1d2730").save(image_path)
    result = run_inference(image_path, "tfod", 0.3)

    output = annotate_image(image_path, result.detections)

    assert output.exists()
    assert output.suffix == ".jpg"
