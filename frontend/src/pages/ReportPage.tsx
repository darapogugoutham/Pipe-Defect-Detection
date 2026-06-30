import { Download } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AnnotatedImageViewer } from "../components/AnnotatedImageViewer";
import { DetectionTable } from "../components/DetectionTable";
import { getReport } from "../services/reportApi";

export function ReportPage() {
  const { id } = useParams();
  const [report, setReport] = useState<any>(null);

  useEffect(() => {
    if (id) getReport(id).then(setReport).catch(() => setReport(null));
  }, [id]);

  function downloadJson() {
    if (!report) return;
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `pipevision-report-${report.inspection_id}.json`;
    link.click();
  }

  if (!report) {
    return <div className="empty-state">Report not found.</div>;
  }

  return (
    <section className="page-stack">
      <div className="section-heading split">
        <div>
          <span className="eyebrow">Report #{report.inspection_id}</span>
          <h2>{report.file_name}</h2>
        </div>
        <button className="secondary-button" onClick={downloadJson}>
          <Download size={18} />
          Download JSON
        </button>
      </div>
      <div className="image-grid">
        <AnnotatedImageViewer title="Original Image" url={report.original_image_url} />
        <AnnotatedImageViewer title="Annotated Image" url={report.processed_image_url} />
      </div>
      <div className="report-summary">
        <span>Model: {report.model_used.toUpperCase()}</span>
        <span>Total defects: {report.total_defects}</span>
        <span>Average confidence: {Math.round(report.average_confidence * 100)}%</span>
        <span>Inference: {Math.round(report.inference_time_ms)} ms</span>
      </div>
      <DetectionTable detections={report.detections} />
      <div className="panel">
        <h3>Recommendation Notes</h3>
        <div className="list-stack">
          {report.detections.map((item: any, index: number) => (
            <article className="list-item" key={index}>
              <strong>{item.defect_class.replaceAll("_", " ")}</strong>
              <span>{item.recommendation}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
