export type TaskStatus = 'backlog' | 'in_progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface TaskDto {
  id: string
  userId: string
  title: string
  description: string | null
  status: TaskStatus | null
  priority: TaskPriority | null
  position: number | null
  createdAt: Date | string | null
  updatedAt: Date | string | null
}

export interface TaskMeta {
  count: number
  maxAllowed: number
  remaining: number
}
