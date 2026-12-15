const ALLOWED_REDIRECT_PREFIXES = ['/dashboard', '/qa', '/guide', '/components'];

export function resolveSafeDashboardRedirect(raw: string | null | undefined): string {
  if (!raw) {
    return '/dashboard';
  }

  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return '/dashboard';
  }

  if (trimmed === '/') {
    return '/dashboard';
  }

  const isAllowed = ALLOWED_REDIRECT_PREFIXES.some(
    prefix => trimmed === prefix || trimmed.startsWith(`${prefix}/`) || trimmed.startsWith(`${prefix}?`),
  );

  return isAllowed ? trimmed : '/dashboard';
}
