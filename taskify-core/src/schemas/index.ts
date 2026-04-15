import { z } from 'zod';
import { Role, TaskStatus, Priority } from '@prisma/client';

// 1. User Schemas
export const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  role: z.nativeEnum(Role),
  avatarUrl: z.string().url().optional().nullable(),
});

// 2. Project Schemas
export const ProjectSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(50),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  description: z.string().optional().nullable(),
});

// 3. Task Schemas
export const TaskSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(3, "Title must be at least 3 characters").max(100, "Title must be 100 characters or less"),
  description: z.string().optional().nullable(),
  status: z.nativeEnum(TaskStatus),
  priority: z.nativeEnum(Priority),
  assigneeId: z.string().uuid().optional().nullable(),
  projectId: z.string().uuid(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export const CreateTaskSchema = TaskSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

export const UpdateTaskSchema = CreateTaskSchema.partial();

export const MoveTaskSchema = z.object({
  status: z.nativeEnum(TaskStatus),
});

// 4. Comment Schemas
export const CommentSchema = z.object({
  id: z.string().uuid(),
  text: z.string().min(1, "Comment cannot be empty"),
  taskId: z.string().uuid(),
  authorId: z.string().uuid(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export const CreateCommentSchema = CommentSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  authorId: true, // authorId taken from auth context
});

export const UpdateCommentSchema = z.object({
  text: z.string().min(1),
});
