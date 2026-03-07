import React from 'react';
import { cn } from '../../utils/cn';
import { Check } from 'lucide-react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, checked, onChange, id, ...props }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).slice(2)}`;

    return (
      <div className="flex items-center gap-3">
        <div className="relative">
          <input
            type="checkbox"
            id={checkboxId}
            ref={ref}
            checked={checked}
            onChange={onChange}
            className="sr-only peer"
            {...props}
          />
          <label
            htmlFor={checkboxId}
            className={cn(
              'flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border-2 transition-all duration-200',
              'peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-200 peer-focus-visible:ring-offset-1',
              checked
                ? 'border-emerald-500 bg-emerald-500 text-white'
                : 'border-slate-300 bg-white hover:border-indigo-400',
              'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
              className
            )}
          >
            <Check
              className={cn(
                'h-3.5 w-3.5 transition-all duration-200',
                checked ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
              )}
              strokeWidth={3}
            />
          </label>
        </div>
        {label && (
          <label
            htmlFor={checkboxId}
            className={cn(
              'cursor-pointer text-sm transition-all duration-200',
              checked ? 'text-slate-400 line-through' : 'text-slate-700'
            )}
          >
            {label}
          </label>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
