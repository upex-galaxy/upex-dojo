interface RateLimitBucket {
  count: number
  resetAt: number
}

const buckets = new Map<string, RateLimitBucket>();

export interface RateLimitInput {
  key: string
  limit?: number
  windowMs?: number
}

export interface RateLimitResult {
  allowed: boolean
  retryAfterSeconds: number
}

export function checkAuthRateLimit(input: RateLimitInput): RateLimitResult {
  const limit = input.limit ?? 30;
  const windowMs = input.windowMs ?? 60_000;
  const now = Date.now();

  const existing = buckets.get(input.key);
  if (!existing || existing.resetAt <= now) {
    buckets.set(input.key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= limit) {
    const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSeconds };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export function getClientRateKey(request: Request, action: string): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const firstIp = forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
  return `${action}:${firstIp}`;
}

export function clearRateLimitBuckets(): void {
  buckets.clear();
}
