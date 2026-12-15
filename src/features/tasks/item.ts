import type { TaskDto } from '@platform/contracts/tasks';
import {
  deleteTaskForUser,
  findTaskByIdForUser,
  updateTaskForUser,
} from '@adapters/tasks';
import { updateTaskSchema } from './schemas';

export type TaskItemResult
  = | { ok: true, task: TaskDto }
    | { ok: false, status: 400 | 404, payload: Record<string, unknown> };

export async function getUserTask(params: { userId: string, taskId: string }): Promise<TaskDto | null> {
  return findTaskByIdForUser(params);
}

export async function updateUserTask(params: {
  userId: string
  taskId: string
  body: unknown
}): Promise<TaskItemResult> {
  const existing = await findTaskByIdForUser({ userId: params.userId, taskId: params.taskId });
  if (!existing) {
    return { ok: false, status: 404, payload: { error: 'Task not found' } };
  }

  const parsed = updateTaskSchema.safeParse(params.body);
  if (!parsed.success) {
    return {
      ok: false,
      status: 400,
      payload: { error: 'Validation failed', details: parsed.error.flatten() },
    };
  }

  const updated = await updateTaskForUser({
    userId: params.userId,
    taskId: params.taskId,
    data: parsed.data,
  });

  if (!updated) {
    return { ok: false, status: 404, payload: { error: 'Task not found' } };
  }

  return { ok: true, task: updated };
}

export async function deleteUserTask(params: { userId: string, taskId: string }): Promise<boolean> {
  return deleteTaskForUser(params);
}
