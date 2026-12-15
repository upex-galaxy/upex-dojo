/* qa-guide-snapshot
   skill-version=1.1.0
   stack=next-15
   ui-kit=shadcn
   icons=lucide-react
   auth-method=nextauth-credentials+cookie+bearer-jwt+disposable-practice
   docs-ui=swagger
   docs-route=/api/docs
   openapi-spec=/api/openapi.json
   db=neon-postgres
   orm=drizzle
   repos-shape=mono
   language=en
   credentials-source=slack:#gremio-proyectos-canvas
   jira-project=OB
   jira-host=https://upexguild1.atlassian.net/browse/OB
   default-branch=staging
*/

import type { Metadata } from 'next';
import { auth, isPracticeLoginEnabled } from '@features/identity';
import { buildQaConfig, QaShell } from '@features/qa-guide';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Software Testability Guide for QA | UPEX Obi Wan',
  description: 'Community QA onboarding, disposable board access, live OpenAPI links, data-testid map, and safe database setup for UPEX Obi Wan.',
};

export default async function QaPage() {
  const session = await auth();
  const practiceLoginEnabled = isPracticeLoginEnabled();
  const config = buildQaConfig(process.env.NEXT_PUBLIC_QA_CANVAS_URL);

  return (
    <QaShell
      config={config}
      isAuthenticated={!!session?.user}
      practiceLoginEnabled={practiceLoginEnabled}
    />
  );
}
