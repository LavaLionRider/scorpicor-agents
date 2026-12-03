import type { AgentLimitsDefinition } from "eve";

export const demoLimits = {
  sessionUsage: ({ window }) =>
    window.inputTokens - window.cacheReadTokens >= 80_000 ||
    window.outputTokens >= 12_000 ||
    (window.costUsd ?? 0) >= 1,
  sessionTimeoutMs: 30 * 60 * 1_000,
} satisfies AgentLimitsDefinition;
