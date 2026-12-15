export interface DeleteTaskResolution {
  shouldRefresh: boolean
  errorMessage: string | null
}

export const TASK_NOT_FOUND_DELETE_ERROR
  = 'Task not found (404). It was already deleted; the board has been refreshed.';

export const DEFAULT_DELETE_TASK_ERROR = 'Could not delete task.';

function extractDeleteErrorMessage(payload: unknown): string | null {
  if (!payload || typeof payload !== 'object') {
    return null;
  }

  const record = payload as Record<string, unknown>;
  if (typeof record.message === 'string' && record.message.trim().length > 0) {
    return record.message.trim();
  }
  if (typeof record.error === 'string' && record.error.trim().length > 0) {
    return record.error.trim();
  }

  return null;
}

export function resolveDeleteTaskResponse(
  status: number,
  payload?: unknown,
): DeleteTaskResolution {
  if (status >= 200 && status < 300) {
    return {
      shouldRefresh: true,
      errorMessage: null,
    };
  }

  if (status === 404) {
    return {
      shouldRefresh: true,
      errorMessage: TASK_NOT_FOUND_DELETE_ERROR,
    };
  }

  return {
    shouldRefresh: false,
    errorMessage: extractDeleteErrorMessage(payload) ?? DEFAULT_DELETE_TASK_ERROR,
  };
}
