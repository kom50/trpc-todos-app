import React, { useState, useMemo } from 'react';
import { useTodos, useClearCompleted } from '../../hooks/useTodos';
import { TodoItem } from './TodoItem';
import { TodoFilter } from '../../types/todo';
import { Button } from '../ui/Button';
import { Skeleton } from '../ui/Skeleton';
import { Badge } from '../ui/Badge';
import { cn } from '../../utils/cn';
import { ListFilter, CheckCircle2, Circle, Layers, Trash2, AlertCircle, Inbox } from 'lucide-react';

const filterOptions: { value: TodoFilter; label: string; icon: React.ReactNode }[] = [
  { value: 'all', label: 'All', icon: <Layers className="h-4 w-4" /> },
  { value: 'active', label: 'Active', icon: <Circle className="h-4 w-4" /> },
  { value: 'completed', label: 'Completed', icon: <CheckCircle2 className="h-4 w-4" /> },
];

export const TodoList: React.FC = () => {
  const [filter, setFilter] = useState<TodoFilter>('all');
  const { data, isLoading, isError, refetch } = useTodos();
  const todos = data?.todos || [];

  const clearCompleted = useClearCompleted();

  const filteredTodos = useMemo(() => {
    if (!todos) return [];

    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const stats = useMemo(() => {
    if (!todos) return { total: 0, active: 0, completed: 0 };
    return {
      total: todos.length,
      active: todos.filter(t => !t.completed).length,
      completed: todos.filter(t => t.completed).length,
    };
  }, [todos]);

  const handleClearCompleted = () => {
    clearCompleted.mutate();
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-4">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-8 w-32" />
        </div>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-red-200 bg-red-50/50 p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
          <AlertCircle className="h-7 w-7 text-red-600" />
        </div>
        <h3 className="text-lg font-semibold text-red-900">Failed to load todos</h3>
        <p className="mt-1 text-sm text-red-600">Something went wrong. Please try again.</p>
        <Button
          onClick={() => refetch()}
          variant="outline"
          className="mt-4 border-red-200 text-red-700 hover:bg-red-100"
        >
          Try Again
        </Button>
      </div>
    );
  }

  // Empty state
  if (!todos || todos.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-12 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
          <Inbox className="h-8 w-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900">No tasks yet</h3>
        <p className="mt-1 text-sm text-slate-500">
          Get started by creating your first task above.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Stats & Filter Bar */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Stats */}
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="px-3 py-1">
            <span className="font-semibold">{stats.total}</span>
            <span className="ml-1 text-slate-500">total</span>
          </Badge>
          <Badge variant="default" className="px-3 py-1">
            <span className="font-semibold">{stats.active}</span>
            <span className="ml-1">active</span>
          </Badge>
          <Badge variant="success" className="px-3 py-1">
            <span className="font-semibold">{stats.completed}</span>
            <span className="ml-1">done</span>
          </Badge>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2">
          <ListFilter className="h-4 w-4 text-slate-400" />
          <div className="flex rounded-lg bg-slate-100 p-1">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setFilter(option.value)}
                className={cn(
                  'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-all duration-200',
                  filter === option.value
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                )}
              >
                {option.icon}
                <span className="hidden sm:inline">{option.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Todo List */}
      <div className="space-y-3">
        {filteredTodos.length === 0 ? (
          <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-8 text-center">
            <p className="text-sm text-slate-500">
              No {filter === 'completed' ? 'completed' : filter === 'active' ? 'active' : ''} tasks
            </p>
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))
        )}
      </div>

      {/* Footer Actions */}
      {stats.completed > 0 && (
        <div className="mt-6 flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearCompleted}
            isLoading={clearCompleted.isPending}
            className="text-slate-400 hover:text-red-600"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Clear {stats.completed} completed
          </Button>
        </div>
      )}
    </div>
  );
};
