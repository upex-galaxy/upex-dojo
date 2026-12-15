'use client';

import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import type { TaskDto, TaskStatus } from '@platform/contracts/tasks';
import {
  closestCorners,
  DndContext,

  DragOverlay,

  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useState } from 'react';
import { TaskCard } from './TaskCard';
import { TaskColumn } from './TaskColumn';

export interface TaskBoardProps {
  tasks: TaskDto[]
  onStatusChange: (taskId: string, status: TaskStatus) => Promise<void>
  onEdit: (task: TaskDto) => void
  onDelete: (taskId: string) => Promise<void>
}

const columns: { id: TaskStatus, title: string, color: string }[] = [
  { id: 'backlog', title: 'Backlog', color: 'bg-card/80' },
  { id: 'in_progress', title: 'In Progress', color: 'bg-amber-950/25' },
  { id: 'done', title: 'Done', color: 'bg-emerald-950/25' },
];

export function TaskBoard({
  tasks,
  onStatusChange,
  onEdit,
  onDelete,
}: TaskBoardProps) {
  const [activeTask, setActiveTask] = useState<TaskDto | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find(item => item.id === event.active.id);
    if (task) {
      setActiveTask(task);
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) {
      return;
    }

    const taskId = active.id as string;
    const newStatus = over.id as TaskStatus;
    const task = tasks.find(item => item.id === taskId);

    if (!task || task.status === newStatus) {
      return;
    }

    await onStatusChange(taskId, newStatus);
  };

  const getTasksByStatus = (status: TaskStatus) =>
    tasks
      .filter(task => task.status === status)
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={(event) => {
        void handleDragEnd(event);
      }}
    >
      <div
        className="grid grid-cols-1 lg:grid-cols-3 gap-4"
        data-testid="task-board"
      >
        {columns.map(column => (
          <TaskColumn
            key={column.id}
            id={column.id}
            title={column.title}
            color={column.color}
            tasks={getTasksByStatus(column.id)}
            onEdit={onEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
      <DragOverlay>
        {activeTask
          ? (
              <TaskCard
                task={activeTask}
                onEdit={() => {}}
                onDelete={() => {}}
                isDragging
              />
            )
          : null}
      </DragOverlay>
    </DndContext>
  );
}
