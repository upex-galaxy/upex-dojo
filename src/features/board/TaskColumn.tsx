'use client';

import type { TaskDto, TaskStatus } from '@platform/contracts/tasks';
import { useDroppable } from '@dnd-kit/core';
import { cn } from '@/lib/utils';
import { TaskCard } from './TaskCard';

export interface TaskColumnProps {
  id: TaskStatus
  title: string
  color: string
  tasks: TaskDto[]
  onEdit: (task: TaskDto) => void
  onDelete: (taskId: string) => Promise<void>
  onStatusChange: (taskId: string, status: TaskStatus) => Promise<void>
}

export function TaskColumn({
  id,
  title,
  color,
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'rounded-xl border border-border/70 p-4 min-h-[260px] lg:min-h-[420px] transition-colors',
        color,
        isOver && 'ring-2 ring-primary ring-offset-2 ring-offset-background',
      )}
      data-testid={`column-${id}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-base" data-testid={`column-title-${id}`}>
          {title}
        </h2>
        <span
          className="text-xs font-medium text-muted-foreground bg-background border border-border px-2 py-0.5 rounded-full"
          data-testid={`column-count-${id}`}
        >
          {tasks.length}
        </span>
      </div>
      <div className="space-y-3">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={() => onEdit(task)}
            onDelete={() => {
              void onDelete(task.id);
            }}
            onStatusChange={(nextStatus) => {
              void onStatusChange(task.id, nextStatus);
            }}
          />
        ))}
        {tasks.length === 0 && (
          <p
            className="text-center text-muted-foreground py-8 text-sm"
            data-testid={`column-empty-${id}`}
          >
            No tasks
          </p>
        )}
      </div>
    </div>
  );
}
