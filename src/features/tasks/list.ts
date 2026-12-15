import type { TaskDto, TaskMeta } from '@platform/contracts/tasks';
import { listTasksByUser } from '@adapters/tasks';
import { MAX_TASKS_PER_USER } from './quota';

export async function listUserTasks(userId: string): Promise<{ tasks: TaskDto[], meta: TaskMeta }> {
  const userTasks = await listTasksByUser(userId);
  const count = userTasks.length;

  return {
    tasks: userTasks,
    meta: {
      count,
      maxAllowed: MAX_TASKS_PER_USER,
      remaining: Math.max(0, MAX_TASKS_PER_USER - count),
    },
  };
}
