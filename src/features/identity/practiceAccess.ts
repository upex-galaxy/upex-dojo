const PRACTICE_HOST_PATTERN = /(?:^|\.)obiwan\.upexgalaxy\.com$|\.vercel\.app$|^localhost(?::\d+)?$/i;

export function isPracticeLoginEnabled(env: Record<string, string | undefined> = process.env): boolean {
  const explicit = env.QA_PRACTICE_ENABLED?.trim().toLowerCase();
  if (explicit === 'false' || explicit === '0' || explicit === 'off') {
    return false;
  }
  if (explicit === 'true' || explicit === '1' || explicit === 'on') {
    return true;
  }

  if (env.VERCEL_ENV === 'preview') {
    return true;
  }

  const candidateUrl = env.NEXTAUTH_URL || env.NEXT_PUBLIC_APP_URL || (env.VERCEL_URL ? `https://${env.VERCEL_URL}` : '');
  if (!candidateUrl) {
    return false;
  }

  try {
    const parsed = new URL(candidateUrl);
    return PRACTICE_HOST_PATTERN.test(parsed.host);
  }
  catch {
    return false;
  }
}
