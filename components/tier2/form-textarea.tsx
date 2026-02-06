'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface FormTextareaProps extends Omit<React.ComponentProps<'textarea'>, 'onChange'> {
  name: string;
  onChange?: { $action: string; data?: Record<string, any> } | ((e: React.ChangeEvent<HTMLTextAreaElement>) => void);
}

/**
 * FormTextarea - A textarea component that manages its own state for form editing.
 * Works with the dynamic renderer's form submission system.
 *
 * The component stores its current value in a data attribute that can be
 * read by the form submission handler.
 */
const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ className, name, defaultValue, value, onChange, readOnly, disabled, ...props }, ref) => {
    // Use internal state initialized from defaultValue or value
    const [internalValue, setInternalValue] = React.useState<string>(
      (defaultValue as string) ?? (value as string) ?? ''
    );

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setInternalValue(e.target.value);
      // If onChange is a function (not an action descriptor), call it
      if (typeof onChange === 'function') {
        onChange(e);
      }
    };

    // Spread props FIRST, then our explicit props to ensure they take precedence
    return (
      <textarea
        {...props}
        name={name}
        value={internalValue}
        onChange={handleChange}
        data-form-field="true"
        data-field-name={name}
        className={cn(
          'flex min-h-[120px] w-full rounded-md border border-input bg-white px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm resize-y',
          className
        )}
        ref={ref}
      />
    );
  }
);
FormTextarea.displayName = 'FormTextarea';

export { FormTextarea };
