'use client';

import React from 'react';

export interface TextProps {
  children: React.ReactNode;
  variant?: 'body' | 'muted' | 'lead' | 'small' | 'large';
  className?: string;
}

const variantClasses: Record<string, string> = {
  body: 'text-base',
  muted: 'text-sm text-muted-foreground',
  lead: 'text-xl text-muted-foreground',
  small: 'text-sm',
  large: 'text-lg',
};

export function Text({ children, variant = 'body', className = '' }: TextProps) {
  return (
    <p className={`${variantClasses[variant]} ${className}`}>
      {children}
    </p>
  );
}
