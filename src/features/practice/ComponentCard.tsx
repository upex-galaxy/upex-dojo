'use client';

import type React from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export interface ComponentCardProps {
  name: string
  icon: React.ComponentType<{ className?: string }>
  href: string
  category?: string
  goal?: string
}

export function ComponentCard({ name, icon: Icon, href, category, goal }: ComponentCardProps) {
  return (
    <Link
      href={href}
      className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg"
      data-testid="component-card-link"
    >
      <Card
        className="h-full bg-card border-border/80 hover:bg-accent/70 hover:border-primary/60 transition-colors flex flex-col justify-between"
        data-testid="component-card"
      >
        <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0 pb-2">
          <div className="space-y-1.5 min-w-0">
            {category && (
              <Badge variant="secondary" className="text-xs font-medium capitalize">
                {category}
              </Badge>
            )}
            <CardTitle className="text-lg font-semibold leading-snug" data-testid="component-card-title">
              {name}
            </CardTitle>
          </div>
          <div className="shrink-0 rounded-md bg-primary/10 dark:bg-primary/15 p-2 text-sky-700 dark:text-sky-300 group-hover:bg-primary/20 transition-colors">
            <Icon className="h-5 w-5" data-testid="component-card-icon" />
          </div>
        </CardHeader>
        {goal && (
          <CardContent className="pt-0 pb-4">
            <p className="text-sm text-muted-foreground leading-relaxed">{goal}</p>
          </CardContent>
        )}
      </Card>
    </Link>
  );
}
