import { Activity, AlertTriangle, Gauge, ScanLine, Timer, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from "recharts";
import { MetricCard } from "../components/MetricCard";
import { getDashboard } from "../services/inspectionApi";
import type { Dashboard } from "../types/inspection";

const fallback: Dashboard = {
  total_inspections: 0,
  total_defects: 0,
  average_confidence: 0,
  most_common_defect: "none",
  fastest_model: "yolov5",
  false_positive_rate: 0.07,
  defect_distribution: [],
  recent_inspections: []
};

export function DashboardPage() {
  const [dashboard, setDashboard] = useState<Dashboard>(fallback);
  useEffect(() => {
    getDashboard().then(setDashboard).catch(() => setDashboard(fallback));
  }, []);

  return (
    <section className="page-stack">
      <div className="section-heading">
        <span className="eyebrow">Operations dashboard</span>
        <h2>Inspection summary</h2>
      </div>
      <div className="metrics-grid">
        <MetricCard label="Total Inspections" value={dashboard.total_inspections} icon={ScanLine} />
        <MetricCard label="Defects Detected" value={dashboard.total_defects} icon={AlertTriangle} />
        <MetricCard label="Average Confidence" value={`${Math.round(dashboard.average_confidence * 100)}%`} icon={TrendingUp} />
        <MetricCard label="Fastest Model" value={dashboard.fastest_model.toUpperCase()} icon={Timer} />
        <MetricCard label="Most Common" value={dashboard.most_common_defect.replaceAll("_", " ")} icon={Activity} />
        <MetricCard label="False Positive Rate" value={`${Math.round(dashboard.false_positive_rate * 100)}%`} icon={Gauge} />
      </div>
      <div className="dashboard-row">
        <div className="panel">
          <h3>Defect Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={dashboard.defect_distribution} dataKey="value" nameKey="name" outerRadius={90}>
                {dashboard.defect_distribution.map((_, index) => (
                  <Cell key={index} fill={["#4db8ff", "#35d07f", "#f4c542", "#ff4d6d", "#b38cff"][index % 5]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#0f1824", border: "1px solid #26384f" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="panel">
          <h3>Recent Inspections</h3>
          <div className="list-stack">
            {dashboard.recent_inspections.map((item) => (
              <article className="list-item" key={item.id}>
                <strong>{item.file_name}</strong>
                <span>{item.model_used} · {item.total_defects} defects · {Math.round(item.average_confidence * 100)}%</span>
              </article>
            ))}
            {!dashboard.recent_inspections.length ? <div className="empty-state">No inspections yet.</div> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
