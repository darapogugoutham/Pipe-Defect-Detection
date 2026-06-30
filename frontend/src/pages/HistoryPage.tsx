import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SeverityBadge } from "../components/SeverityBadge";
import { listInspections } from "../services/inspectionApi";
import type { Inspection } from "../types/inspection";

const classes = ["", "crack", "corrosion", "blockage", "joint_displacement", "root_intrusion"];

export function HistoryPage() {
  const [filter, setFilter] = useState("");
  const [items, setItems] = useState<Inspection[]>([]);

  useEffect(() => {
    listInspections(filter || undefined).then(setItems).catch(() => setItems([]));
  }, [filter]);

  return (
    <section className="page-stack">
      <div className="section-heading split">
        <div>
          <span className="eyebrow">Inspection archive</span>
          <h2>History</h2>
        </div>
        <label className="filter-field">
          <Search size={16} />
          <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            {classes.map((item) => (
              <option key={item || "all"} value={item}>
                {item ? item.replaceAll("_", " ") : "all defect types"}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="history-grid">
        {items.map((item) => (
          <Link to={`/reports/${item.id}`} className="inspection-card" key={item.id}>
            <span>{new Date(item.created_at).toLocaleString()}</span>
            <strong>{item.file_name}</strong>
            <div className="card-meta">
              <span>{item.model_used.toUpperCase()}</span>
              <span>{item.total_defects} defects</span>
              <span>{Math.round(item.average_confidence * 100)}%</span>
            </div>
            <div className="badge-row">
              {item.detections.slice(0, 3).map((detection) => (
                <SeverityBadge key={`${detection.id}-${detection.defect_class}`} severity={detection.severity} />
              ))}
            </div>
          </Link>
        ))}
      </div>
      {!items.length ? <div className="empty-state">Run an inspection to create history.</div> : null}
    </section>
  );
}
