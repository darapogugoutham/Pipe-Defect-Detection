from pathlib import Path
from uuid import uuid4

from PIL import Image, ImageDraw, ImageFont

from app.config import get_settings
from app.services.inference_service import InferenceDetection

settings = get_settings()

SEVERITY_COLORS = {
    "low": "#35d07f",
    "medium": "#f4c542",
    "high": "#ff4d6d",
}


def annotate_image(image_path: Path, detections: list[InferenceDetection]) -> Path:
    with Image.open(image_path).convert("RGB") as image:
        draw = ImageDraw.Draw(image)
        font = ImageFont.load_default()
        for detection in detections:
            x_min, y_min, x_max, y_max = detection.bbox
            color = SEVERITY_COLORS.get(detection.severity, "#4db8ff")
            draw.rectangle((x_min, y_min, x_max, y_max), outline=color, width=4)
            label = f"{detection.defect_class} {detection.confidence:.0%} {detection.severity}"
            text_box = draw.textbbox((x_min, y_min), label, font=font)
            text_height = text_box[3] - text_box[1] + 8
            draw.rectangle((x_min, max(0, y_min - text_height), x_min + 230, y_min), fill=color)
            draw.text((x_min + 6, max(0, y_min - text_height + 4)), label, fill="#061018", font=font)

        output_path = settings.output_dir / f"inspection_{uuid4().hex}.jpg"
        image.save(output_path, quality=92)
        return output_path
