import React, { useState } from 'react';
import { Todo, UpdateTodoSchema } from '../../types/todo';
import { useToggleTodo, useDeleteTodo, useUpdateTodo } from '../../hooks/useTodos';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Checkbox } from '../ui/Checkbox';
import { cn } from '../../utils/cn';
import { Trash2, Edit2, X, Check, Calendar, GripVertical } from 'lucide-react';

interface TodoItemProps {
  todo: Omit<Todo, 'createdAt'> & { createdAt: string };
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});

  const toggleTodo = useToggleTodo();
  const deleteTodo = useDeleteTodo();
  const updateTodo = useUpdateTodo();

  const handleToggle = () => {
    toggleTodo.mutate({ completed: !todo.completed, id: todo.id });
  };

  const handleDelete = () => {
    deleteTodo.mutate({ id: todo.id });
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setErrors({});
  };

  const handleSaveEdit = async () => {
    const input = {
      id: todo.id,
      title: editTitle.trim(),
      description: editDescription.trim() || undefined,
    };

    const result = UpdateTodoSchema.safeParse(input);

    if (!result.success) {
      const fieldErrors: { title?: string; description?: string } = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0] === 'title') fieldErrors.title = issue.message;
        if (issue.path[0] === 'description') fieldErrors.description = issue.message;
      });
      setErrors(fieldErrors);
      console.log("🚀 ~ handleSaveEdit ~ fieldErrors:", result.error.issues)
      return;
    }

    try {
      await updateTodo.mutateAsync(result.data);
      setIsEditing(false);
      setErrors({});
    } catch (error) {
      console.error('Failed to update todo:', error);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSaveEdit();
    }
    if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(date));
  };

  if (isEditing) {
    return (
      <div className="group relative rounded-xl border-2 border-indigo-200 bg-white p-4 shadow-lg shadow-indigo-100/50 animate-in fade-in duration-200">
        <div className="space-y-3">
          <Input
            value={editTitle}
            onChange={(e) => {
              setEditTitle(e.target.value);
              if (errors.title) setErrors({ ...errors, title: undefined });
            }}
            onKeyDown={handleKeyDown}
            error={errors.title}
            autoFocus
            placeholder="Task title"
            className="font-medium"
          />
          <Textarea
            value={editDescription}
            onChange={(e) => {
              setEditDescription(e.target.value);
              if (errors.description) setErrors({ ...errors, description: undefined });
            }}
            onKeyDown={handleKeyDown}
            error={errors.description}
            placeholder="Description (optional)"
            rows={2}
          />
          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleCancelEdit}
            >
              <X className="mr-1.5 h-3.5 w-3.5" />
              Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleSaveEdit}
              isLoading={updateTodo.isPending}
              disabled={!editTitle.trim()}
            >
              <Check className="mr-1.5 h-3.5 w-3.5" />
              Save
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'group relative rounded-xl border border-slate-100 bg-white p-4 transition-all duration-200',
        'hover:border-slate-200 hover:shadow-md hover:shadow-slate-100',
        todo.completed && 'bg-slate-50/80'
      )}
    >
      <div className="flex items-start gap-4">
        {/* Drag Handle (visual only) */}
        <div className="flex h-6 items-center opacity-0 group-hover:opacity-40 transition-opacity cursor-grab">
          <GripVertical className="h-4 w-4 text-slate-400" />
        </div>

        {/* Checkbox */}
        <div className="pt-0.5">
          <Checkbox
            checked={todo.completed}
            onChange={handleToggle}
            disabled={toggleTodo.isPending}
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={cn(
              'text-base font-medium transition-all duration-200',
              todo.completed ? 'text-slate-400 line-through' : 'text-slate-900'
            )}
          >
            {todo.title}
          </h3>

          {todo.description && (
            <p
              className={cn(
                'mt-1 text-sm transition-all duration-200 line-clamp-2',
                todo.completed ? 'text-slate-300' : 'text-slate-500'
              )}
            >
              {todo.description}
            </p>
          )}

          <div className="mt-2 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs text-slate-400">
              <Calendar className="h-3 w-3" />
              {formatDate(todo.createdAt)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleEdit}
            className="text-slate-400 hover:text-indigo-600"
            title="Edit"
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleDelete}
            isLoading={deleteTodo.isPending}
            className="text-slate-400 hover:text-red-600"
            title="Delete"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
