'use client';

import React from 'react';

export interface FragmentProps {
  children: React.ReactNode;
  className?: string;
}

export function Fragment({ children, className = '' }: FragmentProps) {
  if (className) {
    return <div className={className}>{children}</div>;
  }
  return <>{children}</>;
}
