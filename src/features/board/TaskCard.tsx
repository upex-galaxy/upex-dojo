'use client';

import type { TaskDto, TaskStatus } from '@platform/contracts/tasks';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

export interface TaskCardProps {
  task: TaskDto
  onEdit: () => void
  onDelete: () => void
  onStatusChange?: (status: TaskStatus) => void
  isDragging?: boolean
}

const priorityColors = {
  low: 'bg-emerald-950 text-emerald-200 border border-emerald-700/60',
  medium: 'bg-amber-950 text-amber-200 border border-amber-700/60',
  high: 'bg-red-950 text-red-200 border border-red-700/60',
};

const statusOptions: { value: TaskStatus, label: string }[] = [
  { value: 'backlog', label: 'Backlog' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
];

export function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
  isDragging,
}: TaskCardProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  const currentStatus = (task.status ?? 'backlog');

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={cn(
        'bg-background border-border/80 shadow-sm hover:shadow-md transition-shadow',
        isDragging && 'opacity-60 shadow-lg rotate-2',
      )}
      data-testid={`task-card-${task.id}`}
    >
      <CardHeader className="p-3 pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 flex-1 min-w-0">
            <button
              type="button"
              aria-label={`Drag ${task.title}`}
              {...attributes}
              {...listeners}
              className="mt-0.5 text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              data-testid={`task-drag-handle-${task.id}`}
            >
              <GripVertical className="h-4 w-4 shrink-0" />
            </button>
            <h3
              className="font-medium text-sm leading-snug flex-1 break-words"
              data-testid={`task-title-${task.id}`}
            >
              {task.title}
            </h3>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Actions for ${task.title}`}
                className="h-8 w-8 -mr-1 -mt-1 shrink-0"
                data-testid={`task-menu-${task.id}`}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onEdit} data-testid={`task-edit-${task.id}`}>
                <Pencil className="h-4 w-4 mr-2" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={onDelete}
                className="text-destructive focus:text-destructive"
                data-testid={`task-delete-${task.id}`}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent className="p-3 pt-0 space-y-2.5">
        {task.description && (
          <p
            className="text-xs text-muted-foreground line-clamp-2"
            data-testid={`task-description-${task.id}`}
          >
            {task.description}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge
            variant="secondary"
            className={cn('text-xs capitalize', priorityColors[task.priority ?? 'medium'])}
            data-testid={`task-priority-${task.id}`}
          >
            {task.priority ?? 'medium'}
          </Badge>

          {onStatusChange && (
            <label className="sr-only" htmlFor={`task-status-${task.id}`}>
              Move
              {' '}
              {task.title}
              {' '}
              to column
            </label>
          )}
          {onStatusChange && (
            <select
              id={`task-status-${task.id}`}
              value={currentStatus}
              onChange={event => onStatusChange(event.target.value as TaskStatus)}
              aria-label={`Status for ${task.title}`}
              className="h-8 rounded-md border border-input bg-card px-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              data-testid={`task-status-${task.id}`}
            >
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
