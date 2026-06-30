import { Activity, Gauge, Play } from "lucide-react";
import { useMemo, useState } from "react";
import { AnnotatedImageViewer } from "../components/AnnotatedImageViewer";
import { DetectionTable } from "../components/DetectionTable";
import { MetricCard } from "../components/MetricCard";
import { ModelSelector } from "../components/ModelSelector";
import { UploadDropzone } from "../components/UploadDropzone";
import { createInspection } from "../services/inspectionApi";
import type { InspectionResponse } from "../types/inspection";

export function InspectPage() {
  const [file, setFile] = useState<File | null>(null);
  const [model, setModel] = useState("yolov5");
  const [threshold, setThreshold] = useState(0.4);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<InspectionResponse | null>(null);
  const [error, setError] = useState("");
  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : ""), [file]);

  async function runInspection() {
    if (!file) return;
    setIsRunning(true);
    setError("");
    try {
      setResult(await createInspection(file, model, threshold));
    } catch {
      setError("Inspection failed. Confirm the backend is running and the file is a JPG or PNG.");
    } finally {
      setIsRunning(false);
    }
  }

  return (
    <section className="page-grid inspect-grid">
      <div className="control-panel">
        <div className="section-heading">
          <span className="eyebrow">Inspection workflow</span>
          <h2>Run defect detection</h2>
        </div>
        <UploadDropzone file={file} onFile={setFile} />
        <ModelSelector value={model} onChange={setModel} />
        <label className="slider-field">
          <span>Confidence threshold: {Math.round(threshold * 100)}%</span>
          <input
            type="range"
            min="0.2"
            max="0.9"
            step="0.05"
            value={threshold}
            onChange={(event) => setThreshold(Number(event.target.value))}
          />
        </label>
        <button className="primary-button wide" disabled={!file || isRunning} onClick={runInspection}>
          <Play size={18} />
          {isRunning ? "Scanning..." : "Run Inspection"}
        </button>
        {error ? <p className="error-text">{error}</p> : null}
      </div>
      <div className="result-panel">
        <div className="image-grid">
          <AnnotatedImageViewer title="Original CCTV Image" url={previewUrl} />
          <AnnotatedImageViewer title="Annotated Result" url={result?.processed_image_url} />
        </div>
        {result ? (
          <>
            <div className="metrics-grid compact">
              <MetricCard label="Defects" value={result.total_defects} icon={Activity} />
              <MetricCard label="Avg Confidence" value={`${Math.round(result.average_confidence * 100)}%`} icon={Gauge} />
              <MetricCard label="Latency" value={`${Math.round(result.inference_time_ms)} ms`} icon={Gauge} />
            </div>
            <DetectionTable detections={result.detections} />
          </>
        ) : (
          <div className="empty-state">Inspection results will appear after upload and scan.</div>
        )}
      </div>
    </section>
  );
}
