export type Benchmark = {
  id: number;
  model_name: string;
  model_type: string;
  map_50: number;
  map_50_95: number;
  precision_score: number;
  recall_score: number;
  avg_inference_time_ms: number;
  model_size_mb: number;
  notes: string;
};
