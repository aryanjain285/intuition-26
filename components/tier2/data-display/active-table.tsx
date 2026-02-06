'use client';

import React, { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight, ChevronUp, ChevronDown } from 'lucide-react';

export interface ActiveTableColumn {
  key: string;
  label: string;
  type?: 'text' | 'number' | 'currency' | 'date' | 'status';
  render?: (value: any, row: any) => React.ReactNode;
}

export interface ActiveTableProps {
  data: any[];
  columns: ActiveTableColumn[];
  pageSize?: number;
  className?: string;
  actions?: (row: any, index: number) => React.ReactNode;
}

const statusColors: Record<string, string> = {
  active: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  processing: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  shipped: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  inactive: 'bg-muted text-muted-foreground',
  cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  failed: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

function getStatusClass(value: string): string {
  const lower = String(value).toLowerCase();
  return statusColors[lower] || 'bg-muted text-muted-foreground';
}

function detectColumnType(key: string, data: any[]): ActiveTableColumn['type'] {
  if (!data.length) return 'text';
  const sample = data.find(row => row[key] != null)?.[key];
  if (sample == null) return 'text';

  const lowerKey = key.toLowerCase();
  if (['price', 'total', 'amount', 'cost', 'revenue'].some(k => lowerKey.includes(k))) return 'currency';
  if (['status', 'state'].some(k => lowerKey.includes(k))) return 'status';
  if (['date', 'created', 'updated'].some(k => lowerKey.includes(k))) return 'date';
  if (typeof sample === 'number') return 'number';
  return 'text';
}

function formatDate(value: any): string {
  const d = new Date(value);
  if (isNaN(d.getTime())) return String(value);
  // Use consistent format: MMM DD, YYYY (e.g., "Jan 15, 2024")
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

function formatCell(value: any, type?: ActiveTableColumn['type']): React.ReactNode {
  if (value == null) return '—';
  switch (type) {
    case 'currency':
      return `$${Number(value).toFixed(2)}`;
    case 'date':
      return formatDate(value);
    case 'status':
      return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusClass(String(value))}`}>
          {String(value)}
        </span>
      );
    case 'number':
      return typeof value === 'number' ? String(value) : String(value);
    default:
      return String(value);
  }
}

export function ActiveTable({ data, columns, pageSize = 5, className = '', actions }: ActiveTableProps) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const safeData = Array.isArray(data) ? data : [];

  const enrichedColumns = useMemo(() =>
    columns.map(col => ({
      ...col,
      type: col.type || detectColumnType(col.key, safeData),
    })),
    [columns, safeData]
  );

  const filteredData = useMemo(() =>
    safeData.filter(row =>
      Object.values(row).some(val =>
        String(val).toLowerCase().includes(search.toLowerCase())
      )
    ),
    [safeData, search]
  );

  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (aVal == null && bVal == null) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;
      const cmp = typeof aVal === 'number' && typeof bVal === 'number'
        ? aVal - bVal
        : String(aVal).localeCompare(String(bVal));
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [filteredData, sortKey, sortDir]);

  const totalPages = Math.ceil(sortedData.length / pageSize);
  const paginatedData = sortedData.slice((page - 1) * pageSize, page * pageSize);

  function handleSort(key: string) {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  }

  return (
    <div className={`bg-card text-card-foreground rounded-lg border border-border shadow-sm overflow-hidden flex flex-col ${className}`}>
      <div className="p-4 border-b border-border flex justify-between items-center bg-muted/50">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="pl-9 pr-4 py-2 border border-input bg-background text-foreground rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring w-64 placeholder:text-muted-foreground"
          />
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
          {filteredData.length} {filteredData.length === 1 ? 'row' : 'rows'}
        </span>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-muted/50">
            <tr>
              {enrichedColumns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className={`px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer select-none hover:text-foreground transition-colors ${
                    col.type === 'number' || col.type === 'currency' ? 'text-right' : 'text-left'
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {sortKey === col.key && (
                      sortDir === 'asc'
                        ? <ChevronUp className="w-3 h-3" />
                        : <ChevronDown className="w-3 h-3" />
                    )}
                  </span>
                </th>
              ))}
              {actions && (
                <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedData.map((row, i) => (
              <tr key={row.id || i} className="hover:bg-muted/50 transition-colors">
                {enrichedColumns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-6 py-4 whitespace-nowrap text-sm ${
                      col.type === 'number' || col.type === 'currency' ? 'text-right' : ''
                    }`}
                  >
                    {col.render
                      ? col.render(row[col.key], row)
                      : formatCell(row[col.key], col.type)}
                  </td>
                ))}
                {actions && (
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {actions(row, i)}
                  </td>
                )}
              </tr>
            ))}
            {paginatedData.length === 0 && (
              <tr>
                <td colSpan={enrichedColumns.length + (actions ? 1 : 0)} className="px-6 py-8 text-center text-muted-foreground">
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="p-4 border-t border-border flex justify-between items-center bg-muted/50">
          <span className="text-sm text-muted-foreground">
            Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, sortedData.length)} of {sortedData.length}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2 border border-border rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="py-2 px-4 text-sm text-muted-foreground">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-2 border border-border rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
