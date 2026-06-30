export type Detection = {
  id?: number;
  defect_class?: string;
  class?: string;
  confidence: number;
  severity: "low" | "medium" | "high";
  bbox?: number[];
  x_min?: number;
  y_min?: number;
  x_max?: number;
  y_max?: number;
};

export type Inspection = {
  id: number;
  file_name: string;
  original_image_url: string;
  processed_image_url: string | null;
  model_used: string;
  total_defects: number;
  average_confidence: number;
  inference_time_ms: number;
  status: string;
  created_at: string;
  detections: Detection[];
};

export type InspectionResponse = {
  inspection_id: number;
  model_used: string;
  total_defects: number;
  average_confidence: number;
  inference_time_ms: number;
  original_image_url: string;
  processed_image_url: string;
  detections: Detection[];
};

export type Dashboard = {
  total_inspections: number;
  total_defects: number;
  average_confidence: number;
  most_common_defect: string;
  fastest_model: string;
  false_positive_rate: number;
  defect_distribution: { name: string; value: number }[];
  recent_inspections: Array<{
    id: number;
    file_name: string;
    model_used: string;
    total_defects: number;
    average_confidence: number;
    created_at: string;
  }>;
};
