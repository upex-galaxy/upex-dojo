import { isPracticeLoginEnabled } from '@features/identity';
import { EXERCISES, filterExercises } from '@features/practice';
import { buildQaConfig } from '@features/qa-guide';
import { checkAuthRateLimit, clearRateLimitBuckets } from '@platform/rate-limit';
import { resolveSafeDashboardRedirect } from '@platform/safe-redirect';
import { describe, expect, it } from 'bun:test';

describe('Practice catalog contract', () => {
  it('preserves all 31 original exercise links and supports search + reset', () => {
    expect(EXERCISES).toHaveLength(31);
    const buttonMatches = filterExercises({ query: 'buttons', category: 'all' });
    expect(buttonMatches.some(item => item.href === '/components/input/buttons')).toBe(true);

    const noMatches = filterExercises({ query: 'zz-no-match', category: 'all' });
    expect(noMatches).toHaveLength(0);

    const reset = filterExercises({ query: '', category: 'all' });
    expect(reset).toHaveLength(31);
  });
});

describe('QA testability config contract', () => {
  it('points to OB Jira, live OpenAPI, and #gremio-proyectos without leaking secrets or legacy URLs', () => {
    const config = buildQaConfig(null);
    const serialized = JSON.stringify(config);

    expect(config.projectKey).toBe('OB');
    expect(config.jiraUrl).toBe('https://upexguild1.atlassian.net/browse/OB');
    expect(config.paths.spec).toBe('/api/openapi.json');
    expect(config.slackChannel).toBe('#gremio-proyectos');
    expect(config.canvasUrl).toBeNull();
    expect(serialized).not.toContain('jira.upexgalaxy.com');
    expect(serialized).not.toContain('testuser@upex.dev');
    expect(serialized).not.toContain('Test123!');
  });
});

describe('Identity safety contracts', () => {
  it('respects explicit QA_PRACTICE_ENABLED flag and fails closed on unknown origins', () => {
    expect(isPracticeLoginEnabled({ QA_PRACTICE_ENABLED: 'false', VERCEL_ENV: 'preview' })).toBe(false);
    expect(isPracticeLoginEnabled({ QA_PRACTICE_ENABLED: 'true' })).toBe(true);
    expect(isPracticeLoginEnabled({ VERCEL_ENV: 'preview' })).toBe(true);
    expect(isPracticeLoginEnabled({ NEXTAUTH_URL: 'https://obiwan.upexgalaxy.com' })).toBe(true);
    expect(isPracticeLoginEnabled({ NEXTAUTH_URL: 'https://evil.example.com' })).toBe(false);
  });

  it('rejects external and protocol-relative callbackUrl redirects', () => {
    expect(resolveSafeDashboardRedirect('/dashboard')).toBe('/dashboard');
    expect(resolveSafeDashboardRedirect('/dashboard/profile')).toBe('/dashboard/profile');
    expect(resolveSafeDashboardRedirect('https://evil.example.com/phish')).toBe('/dashboard');
    expect(resolveSafeDashboardRedirect('//evil.example.com')).toBe('/dashboard');
    expect(resolveSafeDashboardRedirect('/\\evil.example.com')).toBe('/dashboard');
    expect(resolveSafeDashboardRedirect(null)).toBe('/dashboard');
  });

  it('enforces auth rate limiting with retryAfterSeconds', () => {
    clearRateLimitBuckets();
    expect(checkAuthRateLimit({ key: 'test:ip', limit: 2, windowMs: 60_000 }).allowed).toBe(true);
    expect(checkAuthRateLimit({ key: 'test:ip', limit: 2, windowMs: 60_000 }).allowed).toBe(true);
    const blocked = checkAuthRateLimit({ key: 'test:ip', limit: 2, windowMs: 60_000 });
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
    clearRateLimitBuckets();
  });
});
