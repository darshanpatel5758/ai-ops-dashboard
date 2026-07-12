export interface ModelRow {
  id: string;
  name: string;
  provider: string;
  status: "healthy" | "degraded" | "error";
  avgLatencyMs: number;
  requestsToday: number;
  costTodayUsd: number;
}

export const mockModels: ModelRow[] = [
  {
    id: "m1",
    name: "claude-sonnet-5",
    provider: "Anthropic",
    status: "healthy",
    avgLatencyMs: 612,
    requestsToday: 48213,
    costTodayUsd: 214.32,
  },
  {
    id: "m2",
    name: "claude-haiku-4-5",
    provider: "Anthropic",
    status: "healthy",
    avgLatencyMs: 284,
    requestsToday: 112904,
    costTodayUsd: 96.11,
  },
  {
    id: "m3",
    name: "internal-embed-v3",
    provider: "Self-hosted",
    status: "degraded",
    avgLatencyMs: 1180,
    requestsToday: 30122,
    costTodayUsd: 18.40,
  },
  {
    id: "m4",
    name: "gpt-4o-fallback",
    provider: "Azure OpenAI",
    status: "healthy",
    avgLatencyMs: 940,
    requestsToday: 5310,
    costTodayUsd: 41.87,
  },
  {
    id: "m5",
    name: "legacy-classifier",
    provider: "Self-hosted",
    status: "error",
    avgLatencyMs: 3220,
    requestsToday: 812,
    costTodayUsd: 2.05,
  },
];
