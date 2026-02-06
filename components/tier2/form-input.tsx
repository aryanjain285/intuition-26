'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface FormInputProps extends Omit<React.ComponentProps<'input'>, 'onChange'> {
  name: string;
  onChange?: { $action: string; data?: Record<string, any> } | ((e: React.ChangeEvent<HTMLInputElement>) => void);
}

/**
 * FormInput - An input component that manages its own state for form editing.
 * Works with the dynamic renderer's form submission system.
 *
 * The component stores its current value in a data attribute that can be
 * read by the form submission handler.
 */
const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  ({ className, type, name, defaultValue, value, onChange, readOnly, disabled, ...props }, ref) => {
    // Use internal state initialized from defaultValue or value
    const [internalValue, setInternalValue] = React.useState<string>(
      (defaultValue as string) ?? (value as string) ?? ''
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setInternalValue(e.target.value);
      // If onChange is a function (not an action descriptor), call it
      if (typeof onChange === 'function') {
        onChange(e);
      }
    };

    // Spread props FIRST, then our explicit props to ensure they take precedence
    return (
      <input
        {...props}
        type={type}
        name={name}
        value={internalValue}
        onChange={handleChange}
        data-form-field="true"
        data-field-name={name}
        className={cn(
          'flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
          className
        )}
        ref={ref}
      />
    );
  }
);
FormInput.displayName = 'FormInput';

export { FormInput };
