export interface UsagePoint {
  day: string;
  costUsd: number;
  tokensMillions: number;
}

export const mockUsage: UsagePoint[] = [
  { day: "Mon", costUsd: 310, tokensMillions: 4.1 },
  { day: "Tue", costUsd: 342, tokensMillions: 4.6 },
  { day: "Wed", costUsd: 298, tokensMillions: 3.9 },
  { day: "Thu", costUsd: 401, tokensMillions: 5.2 },
  { day: "Fri", costUsd: 388, tokensMillions: 5.0 },
  { day: "Sat", costUsd: 214, tokensMillions: 2.8 },
  { day: "Sun", costUsd: 372, tokensMillions: 4.8 },
];

export interface StreamEvent {
  id: string;
  model: string;
  tokens: number;
  costUsd: number;
}

export const mockStreamEvents: StreamEvent[] = [
  { id: "e1", model: "claude-sonnet-5", tokens: 1240, costUsd: 0.021 },
  { id: "e2", model: "claude-haiku-4-5", tokens: 512, costUsd: 0.004 },
  { id: "e3", model: "internal-embed-v3", tokens: 88, costUsd: 0.001 },
  { id: "e4", model: "claude-sonnet-5", tokens: 3040, costUsd: 0.058 },
  { id: "e5", model: "gpt-4o-fallback", tokens: 960, costUsd: 0.019 },
  { id: "e6", model: "claude-haiku-4-5", tokens: 2210, costUsd: 0.017 },
  { id: "e7", model: "claude-sonnet-5", tokens: 640, costUsd: 0.011 },
];
