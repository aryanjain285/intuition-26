'use client';

import React from 'react';
import {
  Users,
  DollarSign,
  Package,
  BarChart3,
  Hash,
  Tag,
  CheckCircle,
  Clock,
  ClipboardList,
  ShoppingCart,
  ArrowUpRight,
  ArrowDownRight,
  type LucideIcon,
} from 'lucide-react';

export interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  trend?: {
    value: number;
    label?: string;
  };
  color?: 'blue' | 'green' | 'yellow' | 'purple' | 'red' | 'indigo' | 'orange' | 'default';
  icon?: string;
  className?: string;
}

const colorClasses: Record<string, { bg: string; text: string; iconBg: string; iconText: string }> = {
  blue: { bg: 'bg-blue-50', text: 'text-blue-600', iconBg: 'bg-blue-500', iconText: 'text-white' },
  green: { bg: 'bg-green-50', text: 'text-green-600', iconBg: 'bg-green-500', iconText: 'text-white' },
  yellow: { bg: 'bg-yellow-50', text: 'text-yellow-600', iconBg: 'bg-yellow-500', iconText: 'text-white' },
  purple: { bg: 'bg-purple-50', text: 'text-purple-600', iconBg: 'bg-purple-500', iconText: 'text-white' },
  red: { bg: 'bg-red-50', text: 'text-red-600', iconBg: 'bg-red-500', iconText: 'text-white' },
  indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', iconBg: 'bg-indigo-500', iconText: 'text-white' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-600', iconBg: 'bg-orange-500', iconText: 'text-white' },
  default: { bg: 'bg-slate-50', text: 'text-slate-600', iconBg: 'bg-slate-500', iconText: 'text-white' },
};

const iconMap: Record<string, LucideIcon> = {
  users: Users,
  user: Users,
  revenue: DollarSign,
  money: DollarSign,
  dollar: DollarSign,
  price: DollarSign,
  sales: ShoppingCart,
  orders: Package,
  order: Package,
  products: Tag,
  product: Tag,
  items: Tag,
  total: BarChart3,
  count: Hash,
  active: CheckCircle,
  pending: Clock,
  default: ClipboardList,
};

function getLucideIcon(title: string, iconProp?: string): LucideIcon | null {
  // Handle icon prop if it's a valid string
  if (iconProp && typeof iconProp === 'string') {
    const lower = iconProp.toLowerCase();
    for (const [key, Icon] of Object.entries(iconMap)) {
      if (lower.includes(key)) return Icon;
    }
    return null;
  }

  // Fall back to title-based icon detection
  if (title && typeof title === 'string') {
    const lowerTitle = title.toLowerCase();
    for (const [key, Icon] of Object.entries(iconMap)) {
      if (lowerTitle.includes(key)) return Icon;
    }
  }
  return iconMap.default;
}

function isEmoji(str: any): boolean {
  if (typeof str !== 'string') return false;
  return str.length <= 2 && !/^[a-zA-Z0-9]+$/.test(str);
}

export function StatCard({
  title,
  value,
  description,
  trend,
  color = 'default',
  icon,
  className = '',
}: StatCardProps) {
  const colors = colorClasses[color] || colorClasses.default;

  const formattedValue = typeof value === 'number'
    ? value.toLocaleString()
    : value;

  const LucideIcon = getLucideIcon(title, typeof icon === 'string' ? icon : undefined);
  const showEmoji = typeof icon === 'string' && isEmoji(icon) && !LucideIcon;

  return (
    <div className={`bg-card text-card-foreground rounded-xl border border-border shadow-soft card-hover p-6 ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-1">
            {title}
          </p>
          <h3 className="text-2xl font-bold tabular-nums">
            {formattedValue}
          </h3>
          {description && (
            <p className="text-xs text-muted-foreground mt-2">
              {description}
            </p>
          )}
          {trend && (
            <div className="flex items-center mt-2">
              <span
                className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-medium ${
                  trend.value >= 0
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                }`}
              >
                {trend.value >= 0
                  ? <ArrowUpRight className="w-3 h-3" />
                  : <ArrowDownRight className="w-3 h-3" />}
                {Math.abs(trend.value)}%
              </span>
              {trend.label && (
                <span className="text-xs text-muted-foreground ml-2">{trend.label}</span>
              )}
            </div>
          )}
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colors.iconBg}`}>
          {LucideIcon ? (
            <LucideIcon className={`w-5 h-5 ${colors.iconText}`} />
          ) : showEmoji ? (
            <span className="text-lg">{icon}</span>
          ) : (
            <ClipboardList className={`w-5 h-5 ${colors.iconText}`} />
          )}
        </div>
      </div>
    </div>
  );
}
