'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface StatusDotProps {
  color: string;
  pulse?: boolean;
  className?: string;
}

export function StatusDot({ color, pulse = true, className }: StatusDotProps) {
  return (
    <span className={cn('relative inline-flex h-2 w-2', className)}>
      {pulse && (
        <span
          className={cn(
            'absolute inline-flex h-full w-full rounded-full opacity-75 pulse-ring',
            color
          )}
        />
      )}
      <span className={cn('relative inline-flex h-2 w-2 rounded-full', color)} />
    </span>
  );
}

interface SeverityBadgeProps {
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  label: string;
  className?: string;
}

export function SeverityBadge({
  severity,
  label,
  className,
}: SeverityBadgeProps) {
  const styles: Record<string, string> = {
    critical: 'bg-destructive/10 text-destructive border-destructive/30',
    high: 'bg-warning/10 text-warning border-warning/30',
    medium: 'bg-info/10 text-info border-info/30',
    low: 'bg-secondary/10 text-secondary border-secondary/30',
    info: 'bg-muted text-muted-foreground border-border',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        styles[severity],
        className
      )}
    >
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          severity === 'critical' && 'bg-destructive',
          severity === 'high' && 'bg-warning',
          severity === 'medium' && 'bg-info',
          severity === 'low' && 'bg-secondary',
          severity === 'info' && 'bg-muted-foreground'
        )}
      />
      {label}
    </span>
  );
}

interface KpiCardProps {
  label: string;
  value: number;
  unit?: string;
  icon: LucideIcon;
  trend?: { value: number; positive: boolean };
  format?: (n: number) => string;
  accent?: boolean;
}

export function KpiCard({
  label,
  value,
  unit,
  icon: Icon,
  trend,
  format = (n) => Math.round(n).toLocaleString(),
  accent = false,
}: KpiCardProps) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative overflow-hidden rounded-xl border border-border bg-card p-5"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/50 text-secondary transition-colors group-hover:text-foreground">
          <Icon className="h-5 w-5" />
        </div>
        {trend && (
          <span
            className={cn(
              'flex items-center gap-1 text-xs font-medium',
              trend.positive ? 'text-success' : 'text-destructive'
            )}
          >
            <span className={trend.positive ? 'rotate-0' : 'rotate-180'}>
              ↑
            </span>
            {trend.value}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <div
          className={cn(
            'text-3xl font-semibold tracking-tight',
            accent ? 'text-accent' : 'text-foreground'
          )}
        >
          {format(value)}
          {unit && (
            <span className="ml-1 text-lg font-normal text-muted-foreground">
              {unit}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{label}</p>
      </div>
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}
