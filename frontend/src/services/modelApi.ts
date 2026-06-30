import { api } from "./api";
import type { Benchmark } from "../types/benchmark";

export async function getBenchmarks() {
  const { data } = await api.get<Benchmark[]>("/api/models/benchmarks");
  return data;
}
