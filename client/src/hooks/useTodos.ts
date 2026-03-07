import { trpc } from "../lib/trpc";

/**
 * Custom hooks for Todo operations using tRPC
 * Provides optimistic updates and cache management
 */

// Get all todos with filtering
export function useTodos() {
  return trpc.todo.list.useQuery({
    // filter,
    limit: 50,
  });
}

// Get todo statistics
export function useTodoStats() {
  return trpc.todo.stats.useQuery();
}

// Create a new todo
export function useCreateTodo() {
  const utils = trpc.useUtils();

  return trpc.todo.create.useMutation({
    onSuccess: () => {
      // Invalidate and refetch todos list
      utils.todo.list.invalidate();
      utils.todo.stats.invalidate();
    },
    onError: (error) => {
      console.error("Failed to create todo:", error.message);
    },
  });
}

// Update an existing todo
export function useUpdateTodo() {
  const utils = trpc.useUtils();

  return trpc.todo.update.useMutation({
    onMutate: async (newTodo) => {
      // Cancel outgoing refetches
      await utils.todo.list.cancel();

      // Snapshot previous value
      const previousTodos = utils.todo.list.getData({
        filter: "all",
        limit: 50,
      });

      // Optimistically update
      utils.todo.list.setData({ filter: "all", limit: 50 }, (old) => {
        if (!old) return old;
        return {
          ...old,
          todos: old.todos.map((todo) =>
            todo.id === newTodo.id ? { ...todo, ...newTodo } : todo,
          ),
        };
      });

      return { previousTodos };
    },
    onError: (err, newTodo, context) => {
      // Rollback on error
      if (context?.previousTodos) {
        utils.todo.list.setData(
          { filter: "all", limit: 50 },
          context.previousTodos,
        );
      }
    },
    onSettled: () => {
      utils.todo.list.invalidate();
      utils.todo.stats.invalidate();
    },
  });
}

// Toggle todo completed status
export function useToggleTodo() {
  const utils = trpc.useUtils();

  return trpc.todo.toggle.useMutation({
    onMutate: async ({ id, completed }) => {
      await utils.todo.list.cancel();

      const previousTodos = utils.todo.list.getData({
        filter: "all",
        limit: 50,
      });

      utils.todo.list.setData({ filter: "all", limit: 50 }, (old) => {
        if (!old) return old;
        return {
          ...old,
          todos: old.todos.map((todo) =>
            todo.id === id ? { ...todo, completed } : todo,
          ),
        };
      });

      return { previousTodos };
    },
    onError: (err, variables, context) => {
      if (context?.previousTodos) {
        utils.todo.list.setData(
          { filter: "all", limit: 50 },
          context.previousTodos,
        );
      }
    },
    onSettled: () => {
      utils.todo.list.invalidate();
      utils.todo.stats.invalidate();
    },
  });
}

// Delete a todo
export function useDeleteTodo() {
  const utils = trpc.useUtils();

  return trpc.todo.delete.useMutation({
    onMutate: async ({ id }) => {
      await utils.todo.list.cancel();

      const previousTodos = utils.todo.list.getData({
        filter: "all",
        limit: 50,
      });

      utils.todo.list.setData({ filter: "all", limit: 50 }, (old) => {
        if (!old) return old;
        return {
          ...old,
          todos: old.todos.filter((todo) => todo.id !== id),
        };
      });

      return { previousTodos };
    },
    onError: (err, variables, context) => {
      if (context?.previousTodos) {
        utils.todo.list.setData(
          { filter: "all", limit: 50 },
          context.previousTodos,
        );
      }
    },
    onSettled: () => {
      utils.todo.list.invalidate();
      utils.todo.stats.invalidate();
    },
  });
}

// Clear all completed todos
export function useClearCompleted() {
  const utils = trpc.useUtils();

  return trpc.todo.clearCompleted.useMutation({
    onSuccess: () => {
      utils.todo.list.invalidate();
      utils.todo.stats.invalidate();
    },
  });
}

// Batch operations
export function useBatchToggle() {
  const utils = trpc.useUtils();

  return trpc.todo.batchToggle.useMutation({
    onSuccess: () => {
      utils.todo.list.invalidate();
      utils.todo.stats.invalidate();
    },
  });
}

export function useBatchDelete() {
  const utils = trpc.useUtils();

  return trpc.todo.batchDelete.useMutation({
    onSuccess: () => {
      utils.todo.list.invalidate();
      utils.todo.stats.invalidate();
    },
  });
}
