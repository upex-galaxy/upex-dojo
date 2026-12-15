import type React from 'react';
import { auth } from '@features/identity';
import { redirect } from 'next/navigation';
import { DashboardNav } from './components/DashboardNav';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  return (
    <div className="bg-background" data-testid="dashboard-layout">
      <DashboardNav user={session.user} />
      <section className="container mx-auto px-4 py-6">
        {children}
      </section>
    </div>
  );
}
