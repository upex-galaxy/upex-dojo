import type { TaskDto } from '@platform/contracts/tasks';
import { createTaskForUser, getNextTaskPositionForUser } from '@adapters/tasks';
import { getTaskCount, hasReachedTaskLimit, taskLimitError } from './quota';
import { createTaskSchema } from './schemas';

export type CreateTaskResult
  = | { ok: true, status: 201, task: TaskDto }
    | { ok: false, status: 400 | 429, payload: Record<string, unknown> };

export async function createUserTask(params: { userId: string, body: unknown }): Promise<CreateTaskResult> {
  if (await hasReachedTaskLimit(params.userId)) {
    const currentCount = await getTaskCount(params.userId);
    return { ok: false, status: 429, payload: taskLimitError(currentCount) };
  }

  const parsed = createTaskSchema.safeParse(params.body);
  if (!parsed.success) {
    return {
      ok: false,
      status: 400,
      payload: { error: 'Validation failed', details: parsed.error.flatten() },
    };
  }

  const { title, description, priority, status } = parsed.data;
  const position = await getNextTaskPositionForUser({ userId: params.userId, status });
  const task = await createTaskForUser({
    userId: params.userId,
    title,
    description,
    priority,
    status,
    position,
  });

  return { ok: true, status: 201, task };
}
