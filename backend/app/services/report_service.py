from app.models.inspection import Inspection


def recommendation_for(defect_class: str, severity: str, confidence: float) -> str:
    if severity == "high":
        return f"High severity {defect_class} detected at {confidence:.0%}. Manual engineering review is recommended."
    if severity == "medium":
        return f"Monitor {defect_class} and schedule targeted validation during the next inspection cycle."
    return f"Low severity {defect_class} indication. Keep for trend tracking and false-positive review."


def build_report(inspection: Inspection) -> dict:
    detections = [
        {
            "defect_class": item.defect_class,
            "confidence": item.confidence,
            "severity": item.severity,
            "bbox": [item.x_min, item.y_min, item.x_max, item.y_max],
            "recommendation": recommendation_for(item.defect_class, item.severity, item.confidence),
        }
        for item in inspection.detections
    ]
    return {
        "inspection_id": inspection.id,
        "created_at": inspection.created_at.isoformat(),
        "file_name": inspection.file_name,
        "model_used": inspection.model_used,
        "original_image_url": inspection.original_image_url,
        "processed_image_url": inspection.processed_image_url,
        "total_defects": inspection.total_defects,
        "average_confidence": inspection.average_confidence,
        "inference_time_ms": inspection.inference_time_ms,
        "detections": detections,
        "summary": {
            "high": sum(1 for item in detections if item["severity"] == "high"),
            "medium": sum(1 for item in detections if item["severity"] == "medium"),
            "low": sum(1 for item in detections if item["severity"] == "low"),
        },
    }
