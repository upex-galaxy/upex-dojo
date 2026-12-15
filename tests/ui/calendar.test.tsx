import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'bun:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Calendar } from '@/components/ui/calendar';

describe('Calendar (react-day-picker v9 alignment)', () => {
  it('renders aligned flex rows and matching w-9 columns for weekday headers and day cells', () => {
    const html = renderToStaticMarkup(
      createElement(Calendar, {
        mode: 'single',
        month: new Date(2026, 11, 1),
        selected: new Date(2026, 11, 15),
      }),
    );

    const theadMatch = html.match(/<thead[^>]*><tr class="([^"]+)">([\s\S]*?)<\/tr><\/thead>/);
    expect(theadMatch).not.toBeNull();
    expect(theadMatch?.[1]).toContain('flex');

    const weekdayHeaders = [...(theadMatch?.[2].matchAll(/<th[^>]*class="([^"]+)"[^>]*>/g) ?? [])];
    expect(weekdayHeaders).toHaveLength(7);
    for (const match of weekdayHeaders) {
      expect(match[1]).toContain('w-9');
      expect(match[1]).toContain('text-center');
    }

    const tbodyMatch = html.match(/<tbody[^>]*>([\s\S]*?)<\/tbody>/);
    expect(tbodyMatch).not.toBeNull();

    const weekRows = [...(tbodyMatch?.[1].matchAll(/<tr class="([^"]+)">([\s\S]*?)<\/tr>/g) ?? [])];
    expect(weekRows.length).toBeGreaterThanOrEqual(4);

    for (const [, rowClass, rowContent] of weekRows) {
      expect(rowClass).toContain('flex');
      expect(rowClass).toContain('w-full');

      const dayCells = [...rowContent.matchAll(/<td[^>]*class="([^"]+)"[^>]*>/g)];
      expect(dayCells).toHaveLength(7);
      for (const cell of dayCells) {
        expect(cell[1]).toContain('w-9');
        expect(cell[1]).toContain('h-9');
        expect(cell[1]).not.toContain('inline-flex');
      }
    }

    const dayButtons = [...(tbodyMatch?.[1].matchAll(/<button[^>]*class="([^"]+)"[^>]*>/g) ?? [])];
    expect(dayButtons.length).toBeGreaterThanOrEqual(28);
    expect(dayButtons[0]?.[1]).toContain('h-9');
    expect(dayButtons[0]?.[1]).toContain('w-9');
    expect(dayButtons[0]?.[1]).toContain('min-h-0');
  });

  it('applies v9 navigation, selected, and range selection classes', () => {
    const html = renderToStaticMarkup(
      createElement(Calendar, {
        mode: 'range',
        month: new Date(2026, 11, 1),
        selected: {
          from: new Date(2026, 11, 10),
          to: new Date(2026, 11, 14),
        },
      }),
    );

    expect(html).toContain('day-range-start');
    expect(html).toContain('day-range-end');
    expect(html).toContain('aria-selected:bg-accent');
    expect(html).toContain('[&amp;&gt;button]:bg-primary');
    expect(html).toContain('h-7 w-7 min-h-0');
  });

  it('does not use deprecated react-day-picker v8 classNames keys', () => {
    const source = readFileSync(join(process.cwd(), 'components/ui/calendar.tsx'), 'utf8');
    const deprecatedKeys = [
      'head_row:',
      'head_cell:',
      'nav_button:',
      'nav_button_previous:',
      'nav_button_next:',
      'day_selected:',
      'day_today:',
      'day_outside:',
      'day_disabled:',
      'day_range_middle:',
      'day_range_end:',
      'day_hidden:',
      'dropdown_month:',
      'dropdown_year:',
      'dropdown_icon:',
    ];

    for (const key of deprecatedKeys) {
      expect(source).not.toContain(key);
    }
  });
});
