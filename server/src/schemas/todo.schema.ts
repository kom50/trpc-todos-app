import { z } from "zod";

/**
 * Todo Validation Schemas using Zod
 * Shared between frontend and backend for type safety
 */

export const todoSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Title is required").max(200, "Title is too long"),
  description: z.string().max(1000, "Description is too long").nullable(),
  completed: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Create Todo input
export const createTodoSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title is too long"),
  description: z.string().max(1000, "Description is too long").optional(),
});

// Update Todo input
export const updateTodoSchema = z.object({
  id: z.string(),
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title is too long")
    .optional(),
  description: z.string().max(1000, "Description is too long").optional(),
  completed: z.boolean().optional(),
});

// Toggle Todo input
export const toggleTodoSchema = z.object({
  id: z.string(),
  completed: z.boolean(),
});

// Delete Todo input
export const deleteTodoSchema = z.object({
  id: z.string(),
});

// Get Todo by ID input
export const getTodoByIdSchema = z.object({
  id: z.string(),
});

// List Todos input (with filters)
export const listTodosSchema = z.object({
  filter: z.enum(["all", "active", "completed"]).default("all"),
  search: z.string().optional(),
  limit: z.number().min(1).max(100).default(50),
  cursor: z.string().optional(), // For pagination
});

// Batch operations
export const batchDeleteSchema = z.object({
  ids: z.array(z.string()).min(1, "At least one ID required"),
});

export const batchToggleSchema = z.object({
  ids: z.array(z.string()).min(1, "At least one ID required"),
  completed: z.boolean(),
});

// TypeScript types derived from Zod schemas
export type Todo = z.infer<typeof todoSchema>;
export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;
export type ToggleTodoInput = z.infer<typeof toggleTodoSchema>;
export type ListTodosInput = z.infer<typeof listTodosSchema>;
