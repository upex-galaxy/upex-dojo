import { authenticateForToken } from '@features/identity';
import { checkAuthRateLimit, getClientRateKey } from '@platform/rate-limit';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const rate = checkAuthRateLimit({
      key: getClientRateKey(request, 'auth-login'),
      limit: 30,
      windowMs: 60_000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many login attempts. Please wait and try again.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } },
      );
    }

    const body = await request.json();
    const result = await authenticateForToken(body);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({
      access_token: result.access_token,
      token_type: result.token_type,
      expires_in: result.expires_in,
    });
  }
  catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
