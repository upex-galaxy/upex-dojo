'use client';

import type React from 'react';
import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ComponentLayout } from '@/components/component-layout';

export default function ButtonsPage() {
  const [clickCount, setClickCount] = useState(0);
  const [doubleClickCount, setDoubleClickCount] = useState(0);
  const [rightClickCount, setRightClickCount] = useState(0);

  const handleClick = () => {
    setClickCount((prev) => prev + 1);
  };

  const handleDoubleClick = () => {
    setDoubleClickCount((prev) => prev + 1);
  };

  const handleRightClick = (event: React.MouseEvent) => {
    event.preventDefault();
    setRightClickCount((prev) => prev + 1);
  };

  const handleReset = () => {
    setClickCount(0);
    setDoubleClickCount(0);
    setRightClickCount(0);
  };

  return (
    <ComponentLayout
      category="Input"
      goal="Trigger single click, double-click, and right-click events and assert each counter updates."
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-3xl font-bold" data-testid="page-title">
          Buttons
        </h1>
        <Button
          type="button"
          variant="outline"
          onClick={handleReset}
          data-testid="buttons-reset-button"
        >
          <RotateCcw className="h-4 w-4" />
          Reset counters
        </Button>
      </div>

      <div className="space-y-4" data-testid="buttons-container">
        <div
          className="rounded-lg border border-border bg-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          data-testid="button-section"
        >
          <div className="space-y-1">
            <Button onClick={handleClick} className="w-full sm:w-auto" data-testid="click-button">
              Click me
            </Button>
            <p className="text-xs text-muted-foreground">
              Click once. Expect 1. Selector: <code>click-count</code>
            </p>
          </div>
          <p
            className="text-sm font-medium rounded-md bg-muted px-3 py-2 shrink-0"
            aria-live="polite"
            data-testid="click-count"
          >
            Clicked: {clickCount} times
          </p>
        </div>

        <div
          className="rounded-lg border border-border bg-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          data-testid="button-section"
        >
          <div className="space-y-1">
            <Button
              onDoubleClick={handleDoubleClick}
              className="w-full sm:w-auto"
              data-testid="double-click-button"
            >
              Double click me
            </Button>
            <p className="text-xs text-muted-foreground">
              Double-click once. Expect 1. Selector: <code>double-click-count</code>
            </p>
          </div>
          <p
            className="text-sm font-medium rounded-md bg-muted px-3 py-2 shrink-0"
            aria-live="polite"
            data-testid="double-click-count"
          >
            Double clicked: {doubleClickCount} times
          </p>
        </div>

        <div
          className="rounded-lg border border-border bg-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          data-testid="button-section"
        >
          <div className="space-y-1">
            <Button
              onContextMenu={handleRightClick}
              className="w-full sm:w-auto"
              data-testid="right-click-button"
            >
              Right click me
            </Button>
            <p className="text-xs text-muted-foreground">
              Right-click once. Expect 1. Selector: <code>right-click-count</code>
            </p>
          </div>
          <p
            className="text-sm font-medium rounded-md bg-muted px-3 py-2 shrink-0"
            aria-live="polite"
            data-testid="right-click-count"
          >
            Right clicked: {rightClickCount} times
          </p>
        </div>
      </div>
    </ComponentLayout>
  );
}
