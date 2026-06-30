DEFECT_CLASSES = [
    "crack",
    "corrosion",
    "blockage",
    "joint_displacement",
    "root_intrusion",
]

HIGH_RISK_CLASSES = {"crack", "joint_displacement", "hole", "broken_pipe"}


def calculate_severity(defect_class: str, confidence: float) -> str:
    if defect_class in HIGH_RISK_CLASSES and confidence >= 0.85:
        return "high"
    if confidence >= 0.70:
        return "medium"
    return "low"
