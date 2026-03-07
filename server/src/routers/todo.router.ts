import { router, loggedProcedure } from '../trpc/trpc.js';
import { TodoService } from '../services/todo.service.js';
import {
  createTodoSchema,
  updateTodoSchema,
  toggleTodoSchema,
  deleteTodoSchema,
  getTodoByIdSchema,
  listTodosSchema,
  batchDeleteSchema,
  batchToggleSchema,
} from '../schemas/todo.schema.js';

/**
 * Todo Router - tRPC endpoint definitions
 * All todo-related API endpoints
 */
export const todoRouter = router({
  /**
   * Get all todos with optional filtering and pagination
   * @example trpc.todo.list.useQuery({ filter: 'active' })
   */
  list: loggedProcedure
    .input(listTodosSchema)
    .query(async ({ ctx, input }) => {
      const service = new TodoService(ctx.prisma);
      return service.list(input);
    }),

  /**
   * Get a single todo by ID
   * @example trpc.todo.getById.useQuery({ id: '123' })
   */
  getById: loggedProcedure
    .input(getTodoByIdSchema)
    .query(async ({ ctx, input }) => {
      const service = new TodoService(ctx.prisma);
      return service.getById(input.id);
    }),

  /**
   * Create a new todo
   * @example trpc.todo.create.useMutation()
   */
  create: loggedProcedure
    .input(createTodoSchema)
    .mutation(async ({ ctx, input }) => {
      const service = new TodoService(ctx.prisma);
      return service.create(input);
    }),

  /**
   * Update an existing todo
   * @example trpc.todo.update.useMutation()
   */
  update: loggedProcedure
    .input(updateTodoSchema)
    .mutation(async ({ ctx, input }) => {
      const service = new TodoService(ctx.prisma);
      return service.update(input);
    }),

  /**
   * Toggle todo completed status
   * @example trpc.todo.toggle.useMutation()
   */
  toggle: loggedProcedure
    .input(toggleTodoSchema)
    .mutation(async ({ ctx, input }) => {
      const service = new TodoService(ctx.prisma);
      return service.toggle(input.id, input.completed);
    }),

  /**
   * Delete a todo
   * @example trpc.todo.delete.useMutation()
   */
  delete: loggedProcedure
    .input(deleteTodoSchema)
    .mutation(async ({ ctx, input }) => {
      const service = new TodoService(ctx.prisma);
      return service.delete(input.id);
    }),

  /**
   * Delete multiple todos
   * @example trpc.todo.batchDelete.useMutation()
   */
  batchDelete: loggedProcedure
    .input(batchDeleteSchema)
    .mutation(async ({ ctx, input }) => {
      const service = new TodoService(ctx.prisma);
      return service.batchDelete(input.ids);
    }),

  /**
   * Toggle multiple todos
   * @example trpc.todo.batchToggle.useMutation()
   */
  batchToggle: loggedProcedure
    .input(batchToggleSchema)
    .mutation(async ({ ctx, input }) => {
      const service = new TodoService(ctx.prisma);
      return service.batchToggle(input.ids, input.completed);
    }),

  /**
   * Clear all completed todos
   * @example trpc.todo.clearCompleted.useMutation()
   */
  clearCompleted: loggedProcedure
    .mutation(async ({ ctx }) => {
      const service = new TodoService(ctx.prisma);
      return service.clearCompleted();
    }),

  /**
   * Get todo statistics
   * @example trpc.todo.stats.useQuery()
   */
  stats: loggedProcedure
    .query(async ({ ctx }) => {
      const service = new TodoService(ctx.prisma);
      return service.getStats();
    }),
});
