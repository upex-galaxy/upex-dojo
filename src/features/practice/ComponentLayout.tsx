import type React from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

export interface ComponentLayoutProps {
  children: React.ReactNode
  category?: string
  goal?: string
}

export function ComponentLayout({ children, category, goal }: ComponentLayoutProps) {
  return (
    <section className="flex-1" data-testid="component-page">
      <div className="container max-w-5xl mx-auto px-4 py-8 sm:py-12 space-y-6" data-testid="component-container">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link
              href="/#components-section"
              className="text-cyan-400 hover:text-cyan-300 underline-offset-4 hover:underline whitespace-nowrap"
              data-testid="exercise-breadcrumb-catalog"
            >
              Exercises
            </Link>
            {category && (
              <>
                <ChevronRight className="h-4 w-4 shrink-0" />
                <Badge variant="secondary" className="font-medium">
                  {category}
                </Badge>
              </>
            )}
          </nav>

          <Link
            href="/#components-section"
            className="inline-flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 underline-offset-4 hover:underline whitespace-nowrap"
            data-testid="exercise-back-link"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            All exercises
          </Link>
        </div>

        {goal && (
          <div className="rounded-lg border border-border bg-card/60 px-4 py-3 text-sm text-muted-foreground" data-testid="exercise-goal">
            <span className="font-semibold text-foreground">Practice goal: </span>
            {goal}
          </div>
        )}

        <div>{children}</div>
      </div>
    </section>
  );
}
