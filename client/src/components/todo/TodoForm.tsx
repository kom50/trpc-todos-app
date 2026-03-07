import React, { useState } from 'react';
import { useCreateTodo } from '../../hooks/useTodos';
import { CreateTodoSchema, } from '../../types/todo';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Plus, X } from 'lucide-react';
import { cn } from '../../utils/cn';

export const TodoForm: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});

  const createTodo = useCreateTodo();

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setErrors({});
    setIsExpanded(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const input = {
      title: title.trim(),
      description: description.trim() || undefined,
    };

    // Validate with Zod
    const result = CreateTodoSchema.safeParse(input);

    if (!result.success) {
      const fieldErrors: { title?: string; description?: string } = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0] === 'title') fieldErrors.title = issue.message;
        if (issue.path[0] === 'description') fieldErrors.description = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      await createTodo.mutateAsync(result.data);
      resetForm();
    } catch (error) {
      console.error('Failed to create todo:', error);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !isExpanded) {
      e.preventDefault();
      handleSubmit(e);
    }
    if (e.key === 'Escape') {
      resetForm();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div
        className={cn(
          'rounded-2xl border-2 border-dashed border-slate-200 bg-white/50 backdrop-blur-sm transition-all duration-300',
          isExpanded
            ? 'border-solid border-indigo-200 bg-white shadow-lg shadow-indigo-100/50 p-6'
            : 'hover:border-indigo-300 hover:bg-white'
        )}
      >
        {!isExpanded ? (
          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="flex w-full items-center gap-3 p-4 text-left text-slate-400 hover:text-indigo-600 transition-colors"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
              <Plus className="h-5 w-5" />
            </div>
            <span className="text-base font-medium">Add a new task...</span>
          </button>
        ) : (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <Input
                  placeholder="What needs to be done?"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (errors.title) setErrors({ ...errors, title: undefined });
                  }}
                  onKeyDown={handleKeyDown}
                  error={errors.title}
                  autoFocus
                  className="text-base font-medium"
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={resetForm}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <Textarea
              placeholder="Add a description (optional)..."
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors({ ...errors, description: undefined });
              }}
              onKeyDown={handleKeyDown}
              error={errors.description}
              rows={3}
            />

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="ghost"
                onClick={resetForm}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                isLoading={createTodo.isPending}
                disabled={!title.trim()}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Task
              </Button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
};
