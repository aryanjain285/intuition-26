'use client';

import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

export interface MetricsBadgeProps {
  originalCount: number;
  simplifiedCount: number;
  show?: boolean;
  className?: string;
}

export function MetricsBadge({
  originalCount,
  simplifiedCount,
  show = true,
  className = '',
}: MetricsBadgeProps) {
  if (!show || simplifiedCount >= originalCount) {
    return null;
  }

  const reduction = Math.round(((originalCount - simplifiedCount) / originalCount) * 100);

  return (
    <div
      className={`
        inline-flex items-center gap-2 px-4 py-2
        bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500
        text-white rounded-full text-sm font-medium
        shadow-lg shadow-green-500/30
        animate-metric-bounce backdrop-blur-sm
        border border-white/20
        ${className}
      `}
    >
      <Sparkles className="h-4 w-4 animate-pulse" />
      <span>
        Simplified: <strong className="tabular-nums">{originalCount}</strong> → <strong className="tabular-nums">{simplifiedCount}</strong> elements
      </span>
      <span className="flex items-center gap-0.5 bg-white/25 px-2 py-0.5 rounded-full text-xs font-bold">
        <ArrowDown className="h-3 w-3" />
        {reduction}%
      </span>
    </div>
  );
}

// Compact version for header
export function MetricsBadgeCompact({
  originalCount,
  simplifiedCount,
  show = true,
  className = '',
}: MetricsBadgeProps) {
  if (!show || simplifiedCount >= originalCount) {
    return null;
  }

  return (
    <div
      className={`
        inline-flex items-center gap-1.5 px-2 py-1
        bg-green-100 text-green-800
        dark:bg-green-900/30 dark:text-green-400
        rounded-full text-xs font-medium
        ${className}
      `}
    >
      <Sparkles className="h-3 w-3" />
      <span>{originalCount} → {simplifiedCount}</span>
    </div>
  );
}
