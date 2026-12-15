'use client';

import type { ExerciseCategory } from './exercises';
import { RotateCcw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ComponentCard } from './ComponentCard';
import {
  CATEGORY_LABELS,
  EXERCISE_CATEGORIES,

  EXERCISES,
  filterExercises,
} from './exercises';

export function ExerciseCatalog() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ExerciseCategory | 'all'>('all');

  const filtered = useMemo(
    () => filterExercises({ query, category: selectedCategory }),
    [query, selectedCategory],
  );

  const hasFilters = query.trim().length > 0 || selectedCategory !== 'all';

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('all');
  };

  return (
    <div className="space-y-6" data-testid="exercise-catalog">
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-card/60 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search exercises (e.g. buttons, tables, forms)..."
              aria-label="Search practice exercises"
              className="pl-9"
              data-testid="catalog-search-input"
            />
          </div>
          {hasFilters && (
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              className="w-full sm:w-auto"
              data-testid="catalog-reset-button"
            >
              <RotateCcw className="h-4 w-4" />
              Reset filters
            </Button>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <Button
            type="button"
            size="sm"
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            data-testid="catalog-category-all"
          >
            All
          </Button>
          {EXERCISE_CATEGORIES.map(category => (
            <Button
              key={category}
              type="button"
              size="sm"
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              data-testid={`catalog-category-${category}`}
            >
              {CATEGORY_LABELS[category]}
            </Button>
          ))}
        </div>

        <p
          className="text-sm text-muted-foreground"
          role="status"
          aria-live="polite"
          data-testid="catalog-result-count"
        >
          Showing
          {' '}
          {filtered.length}
          {' '}
          of
          {' '}
          {EXERCISES.length}
          {' '}
          exercises
        </p>
      </div>

      {filtered.length === 0
        ? (
            <div
              className="rounded-xl border border-dashed border-border bg-card/40 p-10 text-center space-y-4"
              data-testid="catalog-empty-state"
            >
              <p className="text-base font-medium text-foreground">No exercises match your filters.</p>
              <p className="text-sm text-muted-foreground">
                Clear your search term or switch back to all categories to browse the full catalog.
              </p>
              <Button
                type="button"
                variant="default"
                onClick={handleReset}
                data-testid="catalog-empty-reset-button"
              >
                <RotateCcw className="h-4 w-4" />
                Show all exercises
              </Button>
            </div>
          )
        : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
              data-testid="components-grid"
            >
              {filtered.map(exercise => (
                <ComponentCard
                  key={exercise.slug}
                  name={exercise.name}
                  icon={Icons[exercise.iconKey]}
                  href={exercise.href}
                  category={CATEGORY_LABELS[exercise.category]}
                  goal={exercise.goal}
                />
              ))}
            </div>
          )}
    </div>
  );
}
