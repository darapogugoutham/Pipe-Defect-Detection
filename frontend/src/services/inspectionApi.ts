import { api } from "./api";
import type { Dashboard, Inspection, InspectionResponse } from "../types/inspection";

export async function createInspection(file: File, model: string, confidenceThreshold: number) {
  const form = new FormData();
  form.append("file", file);
  form.append("model", model);
  form.append("confidence_threshold", String(confidenceThreshold));
  const { data } = await api.post<InspectionResponse>("/api/inspections", form);
  return data;
}

export async function listInspections(defectType?: string) {
  const { data } = await api.get<Inspection[]>("/api/inspections", {
    params: defectType ? { defect_type: defectType } : {}
  });
  return data;
}

export async function getInspection(id: string | number) {
  const { data } = await api.get<Inspection>(`/api/inspections/${id}`);
  return data;
}

export async function getDashboard() {
  const { data } = await api.get<Dashboard>("/api/dashboard");
  return data;
}
