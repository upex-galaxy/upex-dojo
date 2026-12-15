import { createOpenApiResponse } from '@features/api-docs';

export async function GET() {
  return createOpenApiResponse();
}
