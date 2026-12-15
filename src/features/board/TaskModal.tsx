'use client';

import type { TaskDto, TaskPriority } from '@platform/contracts/tasks';
import type React from 'react';
import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

export interface TaskModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  task?: TaskDto
  onSubmit: (data: {
    title: string
    description?: string
    priority: TaskPriority
  }) => Promise<void>
}

export function TaskModal({ open, onOpenChange, task, onSubmit }: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [isLoading, setIsLoading] = useState(false);
  const [titleError, setTitleError] = useState('');

  const isEditing = !!task;

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description ?? '');
      setPriority((task.priority ?? 'medium'));
    }
    else {
      setTitle('');
      setDescription('');
      setPriority('medium');
    }
    setTitleError('');
  }, [task, open]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      setTitleError('Title is required.');
      return;
    }

    setTitleError('');
    setIsLoading(true);
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim() || undefined,
        priority,
      });
    }
    finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[440px]" data-testid="task-modal">
        <DialogHeader>
          <DialogTitle data-testid="task-modal-title">
            {isEditing ? 'Edit Task' : 'Create New Task'}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update the title, description, or priority for this task.'
              : 'Add a task to your private practice board (up to 30 tasks per user).'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={(event) => {
          void handleSubmit(event);
        }}
        >
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  if (titleError) {
                    setTitleError('');
                  }
                }}
                placeholder="Enter task title"
                maxLength={200}
                disabled={isLoading}
                aria-invalid={titleError ? true : undefined}
                aria-describedby={titleError ? 'task-title-error' : undefined}
                data-testid="task-title-input"
              />
              {titleError && (
                <p
                  id="task-title-error"
                  role="alert"
                  className="text-sm font-medium text-destructive"
                  data-testid="task-title-error"
                >
                  {titleError}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description (optional)</Label>
              <Textarea
                id="description"
                value={description}
                onChange={event => setDescription(event.target.value)}
                placeholder="Enter task description"
                maxLength={2000}
                rows={3}
                disabled={isLoading}
                data-testid="task-description-input"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={priority}
                onValueChange={value => setPriority(value as TaskPriority)}
                disabled={isLoading}
              >
                <SelectTrigger id="priority" data-testid="task-priority-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low" data-testid="priority-low">
                    Low
                  </SelectItem>
                  <SelectItem value="medium" data-testid="priority-medium">
                    Medium
                  </SelectItem>
                  <SelectItem value="high" data-testid="priority-high">
                    High
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
              data-testid="task-cancel-button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              data-testid="task-submit-button"
            >
              {isLoading
                ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                      {isEditing ? 'Saving...' : 'Creating...'}
                    </>
                  )
                : isEditing
                  ? (
                      'Save Changes'
                    )
                  : (
                      'Create Task'
                    )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
