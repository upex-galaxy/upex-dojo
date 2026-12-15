import { NextResponse } from 'next/server';
import { openApiDocument } from './swagger';

export function createOpenApiResponse() {
  return NextResponse.json(openApiDocument, {
    headers: {
      'Cache-Control': 'public, max-age=60',
    },
  });
}
