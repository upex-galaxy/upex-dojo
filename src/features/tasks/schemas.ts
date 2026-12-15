import { z } from 'zod';

export const createTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
  description: z.string().max(2000, 'Description must be less than 2000 characters').optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  status: z.enum(['backlog', 'in_progress', 'done']).default('backlog'),
});

export const updateTaskSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(2000).optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
  status: z.enum(['backlog', 'in_progress', 'done']).optional(),
  position: z.number().int().min(0).optional(),
});

export const updateStatusSchema = z.object({
  status: z.enum(['backlog', 'in_progress', 'done']),
  position: z.number().int().min(0).optional(),
});
