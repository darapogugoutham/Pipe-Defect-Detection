import { api } from "./api";

export async function getReport(id: string | number) {
  const { data } = await api.get(`/api/reports/${id}`);
  return data;
}
