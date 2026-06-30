from pathlib import Path

from fastapi.testclient import TestClient
from PIL import Image

from app.main import app


client = TestClient(app)


def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_upload_inspection(tmp_path: Path):
    image_path = tmp_path / "sample.png"
    Image.new("RGB", (480, 320), "#1a2733").save(image_path)

    with image_path.open("rb") as image_file:
        response = client.post(
            "/api/inspections",
            files={"file": ("sample.png", image_file, "image/png")},
            data={"model": "yolov5", "confidence_threshold": "0.4"},
        )

    assert response.status_code == 200
    body = response.json()
    assert body["inspection_id"] > 0
    assert body["processed_image_url"].startswith("/storage/outputs/")


def test_invalid_upload_type_rejected(tmp_path: Path):
    text_path = tmp_path / "sample.txt"
    text_path.write_text("not an image")
    with text_path.open("rb") as file_obj:
        response = client.post(
            "/api/inspections",
            files={"file": ("sample.txt", file_obj, "text/plain")},
            data={"model": "yolov5", "confidence_threshold": "0.4"},
        )
    assert response.status_code == 415
