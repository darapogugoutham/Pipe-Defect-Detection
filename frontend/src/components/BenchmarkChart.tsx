import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Benchmark } from "../types/benchmark";

type Props = {
  data: Benchmark[];
  metric: keyof Benchmark;
  color: string;
};

export function BenchmarkChart({ data, metric, color }: Props) {
  return (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data}>
          <CartesianGrid stroke="#213247" />
          <XAxis dataKey="model_type" stroke="#90a4bd" />
          <YAxis stroke="#90a4bd" />
          <Tooltip contentStyle={{ background: "#0f1824", border: "1px solid #26384f" }} />
          <Bar dataKey={metric as string} fill={color} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
