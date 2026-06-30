import { useEffect, useState } from "react";
import { BenchmarkChart } from "../components/BenchmarkChart";
import { getBenchmarks } from "../services/modelApi";
import type { Benchmark } from "../types/benchmark";

export function ModelsPage() {
  const [benchmarks, setBenchmarks] = useState<Benchmark[]>([]);

  useEffect(() => {
    getBenchmarks().then(setBenchmarks).catch(() => setBenchmarks([]));
  }, []);

  return (
    <section className="page-stack">
      <div className="section-heading">
        <span className="eyebrow">Model engineering</span>
        <h2>Benchmark comparison</h2>
      </div>
      <div className="chart-grid">
        <div className="panel">
          <h3>mAP@0.5</h3>
          <BenchmarkChart data={benchmarks} metric="map_50" color="#4db8ff" />
        </div>
        <div className="panel">
          <h3>Inference Time</h3>
          <BenchmarkChart data={benchmarks} metric="avg_inference_time_ms" color="#35d07f" />
        </div>
        <div className="panel">
          <h3>Precision</h3>
          <BenchmarkChart data={benchmarks} metric="precision_score" color="#f4c542" />
        </div>
        <div className="panel">
          <h3>Model Size</h3>
          <BenchmarkChart data={benchmarks} metric="model_size_mb" color="#ff4d6d" />
        </div>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Model</th>
              <th>mAP@0.5</th>
              <th>Precision</th>
              <th>Recall</th>
              <th>Latency</th>
              <th>Recommendation</th>
            </tr>
          </thead>
          <tbody>
            {benchmarks.map((item) => (
              <tr key={item.id}>
                <td>{item.model_name}</td>
                <td>{Math.round(item.map_50 * 100)}%</td>
                <td>{Math.round(item.precision_score * 100)}%</td>
                <td>{Math.round(item.recall_score * 100)}%</td>
                <td>{item.avg_inference_time_ms} ms</td>
                <td>{item.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
