import { countTasksByUser } from '@adapters/tasks';

export const MAX_TASKS_PER_USER = 30;

export async function getTaskCount(userId: string): Promise<number> {
  return countTasksByUser(userId);
}

export async function hasReachedTaskLimit(userId: string): Promise<boolean> {
  const current = await countTasksByUser(userId);
  return current >= MAX_TASKS_PER_USER;
}

export function taskLimitError(currentCount: number) {
  return {
    error: 'Task limit reached',
    message: `Maximum ${MAX_TASKS_PER_USER} tasks per user. Delete some tasks to create new ones.`,
    currentCount,
    maxAllowed: MAX_TASKS_PER_USER,
  };
}
