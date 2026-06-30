import type { Detection } from "../types/inspection";
import { SeverityBadge } from "./SeverityBadge";

function labelFor(detection: Detection) {
  return detection.defect_class ?? detection.class ?? "unknown";
}

function coordsFor(detection: Detection) {
  const bbox = detection.bbox ?? [detection.x_min, detection.y_min, detection.x_max, detection.y_max];
  return bbox.map((value) => Math.round(Number(value ?? 0))).join(", ");
}

export function DetectionTable({ detections }: { detections: Detection[] }) {
  if (!detections.length) {
    return <div className="empty-state">No defects above the selected confidence threshold.</div>;
  }
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Defect Type</th>
            <th>Confidence</th>
            <th>Severity</th>
            <th>Coordinates</th>
          </tr>
        </thead>
        <tbody>
          {detections.map((detection, index) => (
            <tr key={`${labelFor(detection)}-${index}`}>
              <td>{labelFor(detection).replaceAll("_", " ")}</td>
              <td>{Math.round(detection.confidence * 100)}%</td>
              <td>
                <SeverityBadge severity={detection.severity} />
              </td>
              <td>{coordsFor(detection)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
