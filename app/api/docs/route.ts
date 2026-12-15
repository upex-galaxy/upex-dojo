import { renderSwaggerHtml } from '@features/api-docs';
import { NextResponse } from 'next/server';

export async function GET() {
  return new NextResponse(renderSwaggerHtml(), {
    headers: { 'Content-Type': 'text/html' },
  });
}
