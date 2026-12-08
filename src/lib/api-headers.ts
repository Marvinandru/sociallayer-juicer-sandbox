export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function buildApiHeaders(opts: {
  tenantId: string;
  latencyMs: number;
  remainingOffset?: number;
}): Record<string, string> {
  const remaining = Math.max(120, 992 - (opts.remainingOffset ?? Math.floor(Math.random() * 24)));
  const resetEpoch = Math.floor(Date.now() / 1000) + 3600;
  const reqId = `req_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;

  return {
    "Content-Type": "application/json",
    "X-API-Version": "2026-12-01",
    "X-WhiteLabel-Tenant": opts.tenantId,
    "X-RateLimit-Limit": "1000",
    "X-RateLimit-Remaining": String(remaining),
    "X-RateLimit-Reset": String(resetEpoch),
    "X-Response-Latency-Ms": String(opts.latencyMs),
    "X-SocialLayer-Request-Id": reqId,
    "Cache-Control": "no-store",
  };
}
