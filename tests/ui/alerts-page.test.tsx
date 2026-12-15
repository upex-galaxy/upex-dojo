import { describe, expect, it } from 'bun:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import AlertsPage from '@/app/components/feedback/alerts/page';

describe('AlertsPage (OB-659 visible count indicator)', () => {
  it('renders numeric visible alert count alongside visible alert names on initial render', () => {
    const html = renderToStaticMarkup(createElement(AlertsPage));

    expect(html).toContain('<p data-testid="visible-alerts-count">Visible Count: 4</p>');
    expect(html).toContain(
      '<p data-testid="visible-alerts">Visible (4): default, destructive, success, info</p>',
    );
  });

  it('preserves all existing data-testid attributes and includes visible-alerts-count', () => {
    const html = renderToStaticMarkup(createElement(AlertsPage));

    const expectedTestIds = [
      'page-title',
      'alerts-container',
      'alerts-section',
      'alert-default',
      'alert-destructive',
      'alert-success',
      'alert-info',
      'controls-section',
      'toggle-buttons',
      'toggle-default',
      'toggle-destructive',
      'toggle-success',
      'toggle-info',
      'reset-alerts',
      'alerts-state',
      'visible-alerts-count',
      'visible-alerts',
    ];

    for (const testId of expectedTestIds) {
      expect(html).toContain(`data-testid="${testId}"`);
    }
  });
});
