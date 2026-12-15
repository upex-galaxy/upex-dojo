import { isPracticeLoginEnabled } from '@features/identity';
import { LoginForm } from '@features/identity-ui';
import { Loader2 } from 'lucide-react';
import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

export default function LoginPage() {
  const practiceLoginEnabled = isPracticeLoginEnabled();

  return (
    <Suspense
      fallback={(
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}
    >
      <LoginForm practiceLoginEnabled={practiceLoginEnabled} />
    </Suspense>
  );
}
