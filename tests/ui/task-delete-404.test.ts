import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  DEFAULT_DELETE_TASK_ERROR,
  resolveDeleteTaskResponse,
  TASK_NOT_FOUND_DELETE_ERROR,
} from '@features/board';
import { describe, expect, it } from 'bun:test';

describe('resolveDeleteTaskResponse (OB-569)', () => {
  it('returns a 404 task-not-found message and signals board refresh on HTTP 404', () => {
    const result = resolveDeleteTaskResponse(404, { error: 'Task not found' });

    expect(result.shouldRefresh).toBe(true);
    expect(result.errorMessage).toBe(TASK_NOT_FOUND_DELETE_ERROR);
    expect(result.errorMessage).toContain('404');
    expect(result.errorMessage?.toLowerCase()).toContain('not found');
  });

  it('signals board refresh with no error on 2xx responses', () => {
    expect(resolveDeleteTaskResponse(200)).toEqual({
      shouldRefresh: true,
      errorMessage: null,
    });
    expect(resolveDeleteTaskResponse(204)).toEqual({
      shouldRefresh: true,
      errorMessage: null,
    });
  });

  it('surfaces API error or message on non-404 error responses without refreshing', () => {
    expect(
      resolveDeleteTaskResponse(500, { error: 'Internal server error' }),
    ).toEqual({
      shouldRefresh: false,
      errorMessage: 'Internal server error',
    });

    expect(
      resolveDeleteTaskResponse(403, { message: 'Forbidden action' }),
    ).toEqual({
      shouldRefresh: false,
      errorMessage: 'Forbidden action',
    });
  });

  it('falls back to default delete error when payload is missing or malformed', () => {
    expect(resolveDeleteTaskResponse(500)).toEqual({
      shouldRefresh: false,
      errorMessage: DEFAULT_DELETE_TASK_ERROR,
    });
    expect(resolveDeleteTaskResponse(500, null)).toEqual({
      shouldRefresh: false,
      errorMessage: DEFAULT_DELETE_TASK_ERROR,
    });
    expect(resolveDeleteTaskResponse(500, { error: '   ' })).toEqual({
      shouldRefresh: false,
      errorMessage: DEFAULT_DELETE_TASK_ERROR,
    });
  });
});

describe('DashboardBoard delete 404 contract', () => {
  it('handles 404 delete responses, refreshes before setting error, and preserves data-testid attributes', () => {
    const source = readFileSync(
      join(process.cwd(), 'src/features/board/DashboardBoard.tsx'),
      'utf8',
    );

    expect(source).toContain('resolveDeleteTaskResponse');
    expect(source).toContain('response.status === 404');

    const refreshIndex = source.indexOf('if (resolution.shouldRefresh)');
    const errorIndex = source.indexOf('if (resolution.errorMessage)');
    expect(refreshIndex).toBeGreaterThan(-1);
    expect(errorIndex).toBeGreaterThan(refreshIndex);

    const expectedTestIds = [
      'loading-spinner',
      'dashboard-page',
      'dashboard-title',
      'task-count',
      'new-task-button',
      'task-limit-message',
      'board-load-error',
      'board-retry-button',
      'board-action-error',
      'board-first-task-prompt',
      'board-create-first-task-button',
    ];

    for (const testId of expectedTestIds) {
      expect(source).toContain(`data-testid="${testId}"`);
    }
  });
});
