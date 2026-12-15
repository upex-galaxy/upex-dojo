import type { TaskDto } from '@platform/contracts/tasks';
import {
  findTaskByIdForUser,
  getNextTaskPositionForUser,
  updateTaskForUser,
} from '@adapters/tasks';
import { updateStatusSchema } from './schemas';

export type MoveTaskResult
  = | { ok: true, task: TaskDto }
    | { ok: false, status: 400 | 404, payload: Record<string, unknown> };

export async function moveUserTaskStatus(params: {
  userId: string
  taskId: string
  body: unknown
}): Promise<MoveTaskResult> {
  const existing = await findTaskByIdForUser({ userId: params.userId, taskId: params.taskId });
  if (!existing) {
    return { ok: false, status: 404, payload: { error: 'Task not found' } };
  }

  const parsed = updateStatusSchema.safeParse(params.body);
  if (!parsed.success) {
    return {
      ok: false,
      status: 400,
      payload: { error: 'Validation failed', details: parsed.error.flatten() },
    };
  }

  const { status, position } = parsed.data;
  const resolvedPosition = position !== undefined
    ? position
    : await getNextTaskPositionForUser({ userId: params.userId, status });

  const updated = await updateTaskForUser({
    userId: params.userId,
    taskId: params.taskId,
    data: { status, position: resolvedPosition },
  });

  if (!updated) {
    return { ok: false, status: 404, payload: { error: 'Task not found' } };
  }

  return { ok: true, task: updated };
}
