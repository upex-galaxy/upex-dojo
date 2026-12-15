import type { TaskDto, TaskPriority, TaskStatus } from '@platform/contracts/tasks';
import { and, count, desc, eq } from 'drizzle-orm';
import { db, tasks } from '@/db';

export interface CreateTaskRecordInput {
  userId: string
  title: string
  description?: string
  priority: TaskPriority
  status: TaskStatus
  position: number
}

export interface UpdateTaskRecordInput {
  userId: string
  taskId: string
  data: {
    title?: string
    description?: string
    priority?: TaskPriority
    status?: TaskStatus
    position?: number
  }
}

export async function listTasksByUser(userId: string): Promise<TaskDto[]> {
  return db
    .select()
    .from(tasks)
    .where(eq(tasks.userId, userId))
    .orderBy(desc(tasks.createdAt));
}

export async function countTasksByUser(userId: string): Promise<number> {
  const result = await db
    .select({ count: count() })
    .from(tasks)
    .where(eq(tasks.userId, userId));

  return result[0]?.count ?? 0;
}

export async function findTaskByIdForUser(params: { userId: string, taskId: string }): Promise<TaskDto | null> {
  const task = await db.query.tasks.findFirst({
    where: and(eq(tasks.id, params.taskId), eq(tasks.userId, params.userId)),
  });
  return task ?? null;
}

export async function getNextTaskPositionForUser(params: { userId: string, status: TaskStatus }): Promise<number> {
  const userTasks = await db
    .select()
    .from(tasks)
    .where(eq(tasks.userId, params.userId));

  const columnTasks = userTasks.filter(task => task.status === params.status);
  const maxPosition = Math.max(0, ...columnTasks.map(task => task.position ?? 0));
  return maxPosition + 1;
}

export async function createTaskForUser(input: CreateTaskRecordInput): Promise<TaskDto> {
  const [created] = await db
    .insert(tasks)
    .values({
      userId: input.userId,
      title: input.title,
      description: input.description,
      priority: input.priority,
      status: input.status,
      position: input.position,
    })
    .returning();

  return created;
}

export async function updateTaskForUser(input: UpdateTaskRecordInput): Promise<TaskDto | null> {
  const [updated] = await db
    .update(tasks)
    .set({
      ...input.data,
      updatedAt: new Date(),
    })
    .where(and(eq(tasks.id, input.taskId), eq(tasks.userId, input.userId)))
    .returning();

  return updated ?? null;
}

export async function deleteTaskForUser(params: { userId: string, taskId: string }): Promise<boolean> {
  const deleted = await db
    .delete(tasks)
    .where(and(eq(tasks.id, params.taskId), eq(tasks.userId, params.userId)))
    .returning({ id: tasks.id });

  return deleted.length > 0;
}
