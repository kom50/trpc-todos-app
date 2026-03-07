import { TRPCError } from "@trpc/server";
import type { PrismaClient } from "@prisma/client";
import type {
  CreateTodoInput,
  UpdateTodoInput,
  ListTodosInput,
} from "../schemas/todo.schema.js";

/**
 * Todo Service - Business logic layer
 * Separates business logic from router definitions
 */
export class TodoService {
  constructor(private prisma: PrismaClient) {}

  /**
   * Get all todos with optional filtering
   */
  async list(input: ListTodosInput) {
    const { filter, search, limit, cursor } = input;

    // Build where clause
    const where: any = {};

    if (filter === "active") {
      where.completed = false;
    } else if (filter === "completed") {
      where.completed = true;
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const todos = await this.prisma.todo.findMany({
      where,
      take: limit + 1, // Fetch one extra to determine if there's a next page
      cursor: cursor ? { id: cursor } : undefined,
      orderBy: { createdAt: "desc" },
    });

    // Check if there are more results
    let nextCursor: string | undefined;
    if (todos.length > limit) {
      const nextItem = todos.pop();
      nextCursor = nextItem?.id;
    }

    return {
      todos,
      nextCursor,
    };
  }

  /**
   * Get a single todo by ID
   */
  async getById(id: string) {
    const todo = await this.prisma.todo.findUnique({
      where: { id },
    });

    if (!todo) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: `Todo with ID '${id}' not found`,
      });
    }

    return todo;
  }

  /**
   * Create a new todo
   */
  async create(input: CreateTodoInput) {
    const todo = await this.prisma.todo.create({
      data: {
        title: input.title.trim(),
        description: input.description?.trim() || "",
        completed: false,
      },
    });

    return todo;
  }

  /**
   * Update an existing todo
   */
  async update(input: UpdateTodoInput) {
    const { id, ...data } = input;

    // Check if todo exists
    const existing = await this.prisma.todo.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: `Todo with ID '${id}' not found`,
      });
    }

    // Clean up the data
    const updateData: any = {};
    if (data.title !== undefined) updateData.title = data.title.trim();
    if (data.description !== undefined)
      updateData.description = data.description?.trim() || null;
    if (data.completed !== undefined) updateData.completed = data.completed;

    const todo = await this.prisma.todo.update({
      where: { id },
      data: updateData,
    });

    return todo;
  }

  /**
   * Toggle todo completed status
   */
  async toggle(id: string, completed: boolean) {
    const existing = await this.prisma.todo.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: `Todo with ID '${id}' not found`,
      });
    }

    const todo = await this.prisma.todo.update({
      where: { id },
      data: { completed },
    });

    return todo;
  }

  /**
   * Delete a todo
   */
  async delete(id: string) {
    const existing = await this.prisma.todo.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: `Todo with ID '${id}' not found`,
      });
    }

    await this.prisma.todo.delete({
      where: { id },
    });

    return { success: true, id };
  }

  /**
   * Delete multiple todos
   */
  async batchDelete(ids: string[]) {
    const result = await this.prisma.todo.deleteMany({
      where: { id: { in: ids } },
    });

    return {
      success: true,
      deletedCount: result.count,
    };
  }

  /**
   * Toggle multiple todos
   */
  async batchToggle(ids: string[], completed: boolean) {
    const result = await this.prisma.todo.updateMany({
      where: { id: { in: ids } },
      data: { completed },
    });

    return {
      success: true,
      updatedCount: result.count,
    };
  }

  /**
   * Clear all completed todos
   */
  async clearCompleted() {
    const result = await this.prisma.todo.deleteMany({
      where: { completed: true },
    });

    return {
      success: true,
      deletedCount: result.count,
    };
  }

  /**
   * Get todo statistics
   */
  async getStats() {
    const [total, completed, active] = await Promise.all([
      this.prisma.todo.count(),
      this.prisma.todo.count({ where: { completed: true } }),
      this.prisma.todo.count({ where: { completed: false } }),
    ]);

    return {
      total,
      completed,
      active,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }
}
