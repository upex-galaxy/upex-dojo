import { createOpenApiResponse, openApiDocument, renderSwaggerHtml } from '@features/api-docs';
import { describe, expect, it } from 'bun:test';

describe('OpenAPI & Swagger contract', () => {
  it('exposes OpenAPI 3.0.0 with all 6 paths and 9 operations', () => {
    expect(openApiDocument.openapi).toBe('3.0.0');
    const paths = Object.keys(openApiDocument.paths ?? {});
    expect(paths).toHaveLength(6);
    expect(paths).toContain('/api/auth/register');
    expect(paths).toContain('/api/auth/login');
    expect(paths).toContain('/api/auth/me');
    expect(paths).toContain('/api/tasks');
    expect(paths).toContain('/api/tasks/{id}');
    expect(paths).toContain('/api/tasks/{id}/status');

    const operationsCount = Object.values(openApiDocument.paths ?? {}).reduce((acc, item) => {
      const methods = ['get', 'post', 'put', 'delete', 'patch'].filter(
        method => item && method in item,
      );
      return acc + methods.length;
    }, 0);
    expect(operationsCount).toBe(9);
  });

  it('defaults Swagger server selection to same-origin (/) and puts staging before localhost', () => {
    const servers = openApiDocument.servers ?? [];
    expect(servers.length).toBeGreaterThanOrEqual(2);
    expect(servers[0]?.url).toBe('/');
    expect(servers[1]?.url).toBe('https://obiwan.upexgalaxy.com');
  });

  it('returns identical JSON payload via createOpenApiResponse and points Swagger UI to /api/openapi.json', async () => {
    const response = createOpenApiResponse();
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('application/json');
    const parsed = await response.json();
    expect(parsed.openapi).toBe('3.0.0');
    expect(parsed.servers[0].url).toBe('/');

    const html = renderSwaggerHtml();
    expect(html).toContain('url: \'/api/openapi.json\'');
  });
});
