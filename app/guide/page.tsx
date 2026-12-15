import type { Metadata } from 'next';
import { GuideView } from '@features/qa-guide';

export const metadata: Metadata = {
  title: 'Backend Integration Guide | UPEX Obi Wan',
  description: 'Connect OpenAPI MCP, REST clients, and read-only PostgreSQL checks to UPEX Obi Wan.',
};

export default function GuidePage() {
  return <GuideView />;
}
