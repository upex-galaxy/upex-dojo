'use client';

import type { TaskDto, TaskMeta, TaskPriority, TaskStatus } from '@platform/contracts/tasks';
import { AlertCircle, Loader2, Plus, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { TaskBoard } from './TaskBoard';
import { resolveDeleteTaskResponse } from './taskDeleteResponse';
import { TaskModal } from './TaskModal';

export function DashboardBoard() {
  const [tasks, setTasks] = useState<TaskDto[]>([]);
  const [meta, setMeta] = useState<TaskMeta | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskDto | null>(null);

  const fetchTasks = useCallback(async () => {
    setLoadError('');
    try {
      const response = await fetch('/api/tasks', { cache: 'no-store' });
      if (!response.ok) {
        setLoadError('Could not load your tasks. Check your session and try again.');
        return;
      }
      const data = await response.json();
      setTasks(data.tasks ?? []);
      setMeta(data.meta ?? null);
    }
    catch {
      setLoadError('Network error while loading tasks. Please try again.');
    }
    finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchTasks();
  }, [fetchTasks]);

  const handleCreateTask = async (data: {
    title: string
    description?: string
    priority: TaskPriority
  }) => {
    setActionError('');
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        await fetchTasks();
        setIsModalOpen(false);
        return;
      }

      const payload = await response.json();
      setActionError(payload.message || payload.error || 'Could not create task.');
    }
    catch {
      setActionError('Network error while creating task.');
    }
  };

  const handleUpdateTask = async (
    taskId: string,
    data: {
      title?: string
      description?: string
      priority?: TaskPriority
      status?: TaskStatus
    },
  ) => {
    setActionError('');
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        await fetchTasks();
        setEditingTask(null);
      }
      else {
        setActionError('Could not update task.');
      }
    }
    catch {
      setActionError('Network error while updating task.');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    setActionError('');
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE',
      });

      const payload = response.ok || response.status === 404
        ? null
        : await response.json().catch(() => null);
      const resolution = resolveDeleteTaskResponse(response.status, payload);

      if (resolution.shouldRefresh) {
        await fetchTasks();
      }
      if (resolution.errorMessage) {
        setActionError(resolution.errorMessage);
      }
    }
    catch {
      setActionError('Network error while deleting task.');
    }
  };

  const handleStatusChange = async (taskId: string, status: TaskStatus) => {
    setActionError('');
    const previousTasks = tasks;
    setTasks(current =>
      current.map(item => (item.id === taskId ? { ...item, status } : item)),
    );

    try {
      const response = await fetch(`/api/tasks/${taskId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        setTasks(previousTasks);
        setActionError('Could not move task. Changes were reverted.');
        return;
      }

      await fetchTasks();
    }
    catch {
      setTasks(previousTasks);
      setActionError('Network error while moving task. Changes were reverted.');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[50vh]" data-testid="loading-spinner">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="dashboard-page">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold" data-testid="dashboard-title">
            My Tasks
          </h1>
          {meta && (
            <p className="text-sm text-muted-foreground mt-1" data-testid="task-count">
              {meta.count}
              {' '}
              /
              {meta.maxAllowed}
              {' '}
              tasks (
              {meta.remaining}
              {' '}
              remaining)
            </p>
          )}
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          disabled={meta?.remaining === 0}
          aria-describedby={meta?.remaining === 0 ? 'task-limit-message' : undefined}
          className="w-full sm:w-auto"
          data-testid="new-task-button"
        >
          <Plus className="h-4 w-4 shrink-0" />
          New Task
        </Button>
      </div>

      {meta && meta.remaining === 0 && (
        <Alert role="status" data-testid="task-limit-message">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription id="task-limit-message">
            You reached the limit of
            {' '}
            {meta.maxAllowed}
            {' '}
            tasks. Delete a task to create a new one.
          </AlertDescription>
        </Alert>
      )}

      {loadError && (
        <Alert variant="destructive" role="alert" data-testid="board-load-error">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
            <span>{loadError}</span>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setIsLoading(true);
                void fetchTasks();
              }}
              data-testid="board-retry-button"
            >
              <RefreshCw className="h-4 w-4 shrink-0" />
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {actionError && (
        <Alert variant="destructive" role="alert" data-testid="board-action-error">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{actionError}</AlertDescription>
        </Alert>
      )}

      {!loadError && tasks.length === 0 && (
        <div
          className="rounded-xl border border-dashed border-border bg-card/50 p-6 text-center space-y-3"
          data-testid="board-first-task-prompt"
        >
          <p className="text-base font-medium text-foreground">Your practice board is empty</p>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Create your first task, then drag it or use its status selector to test Backlog, In Progress, and Done transitions.
          </p>
          <Button onClick={() => setIsModalOpen(true)} data-testid="board-create-first-task-button">
            <Plus className="h-4 w-4 shrink-0" />
            Create your first task
          </Button>
        </div>
      )}

      <TaskBoard
        tasks={tasks}
        onStatusChange={handleStatusChange}
        onEdit={setEditingTask}
        onDelete={handleDeleteTask}
      />

      <TaskModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onSubmit={handleCreateTask}
      />

      {editingTask && (
        <TaskModal
          open={!!editingTask}
          onOpenChange={open => !open && setEditingTask(null)}
          task={editingTask}
          onSubmit={async data => handleUpdateTask(editingTask.id, data)}
        />
      )}
    </div>
  );
}
