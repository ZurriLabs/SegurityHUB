'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Brain,
  Zap,
  CheckCircle2,
  Eye,
  MapPin,
  Clock,
  Cctv,
  Sparkles,
  ChevronRight,
  X,
  AlertTriangle,
  TrendingUp,
  FileText,
} from 'lucide-react';
import { AppShell } from '@/components/app-shell';
import { PageHeader } from '@/components/page-header';
import { MotionSection } from '@/components/motion';
import { AnimatedNumber } from '@/components/animated-number';
import { SeverityBadge, StatusDot } from '@/components/security-primitives';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { mockAlerts, severityConfig, timeAgo, formatTime, formatDate } from '@/lib/data';

type FilterSeverity = 'all' | 'critical' | 'high' | 'medium' | 'low';
type FilterStatus = 'all' | 'active' | 'acknowledged' | 'resolved';

export default function AlertsPage() {
  const [severityFilter, setSeverityFilter] = useState<FilterSeverity>('all');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [selected, setSelected] = useState<(typeof mockAlerts)[0] | null>(null);

  const filtered = useMemo(() => {
    return mockAlerts.filter((a) => {
      if (severityFilter !== 'all' && a.severity !== severityFilter) return false;
      if (statusFilter !== 'all' && a.status !== statusFilter) return false;
      return true;
    });
  }, [severityFilter, statusFilter]);

  const activeCount = mockAlerts.filter((a) => a.status === 'active').length;
  const criticalCount = mockAlerts.filter(
    (a) => a.severity === 'critical' && a.status === 'active'
  ).length;
  const resolvedToday = mockAlerts.filter((a) => a.status === 'resolved').length;
  const avgConfidence = Math.round(
    mockAlerts.reduce((sum, a) => sum + a.confidence, 0) / mockAlerts.length
  );

  return (
    <AppShell>
      <PageHeader
        title="AI Threat Alerts"
        subtitle="Prioritized detections from the AI vision engine"
        icon={<ShieldAlert className="h-5 w-5" />}
        actions={
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
            <Brain className="h-4 w-4 text-accent" />
            <span className="text-xs font-medium text-foreground">
              AI Engine v4.2
            </span>
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
            </span>
          </div>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <MotionSection delay={0}>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-destructive/20 bg-destructive/10 text-destructive">
                <ShieldAlert className="h-5 w-5" />
              </div>
              {criticalCount > 0 && (
                <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-bold text-destructive">
                  {criticalCount} CRITICAL
                </span>
              )}
            </div>
            <p className="mt-3 text-3xl font-semibold text-foreground">
              <AnimatedNumber value={activeCount} />
            </p>
            <p className="text-sm text-muted-foreground">Active Alerts</p>
          </div>
        </MotionSection>
        <MotionSection delay={0.05}>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/40 text-success">
                <CheckCircle2 className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-semibold text-foreground">
              <AnimatedNumber value={resolvedToday} />
            </p>
            <p className="text-sm text-muted-foreground">Resolved Today</p>
          </div>
        </MotionSection>
        <MotionSection delay={0.1}>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/40 text-info">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-semibold text-foreground">
              <AnimatedNumber value={avgConfidence} format={(n) => `${Math.round(n)}%`} />
            </p>
            <p className="text-sm text-muted-foreground">Avg Confidence</p>
          </div>
        </MotionSection>
        <MotionSection delay={0.15}>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/40 text-accent">
                <Zap className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-semibold text-foreground">
              <AnimatedNumber value={1.8} format={(n) => n.toFixed(1)} />
              <span className="text-lg text-muted-foreground">s</span>
            </p>
            <p className="text-sm text-muted-foreground">Avg Response</p>
          </div>
        </MotionSection>
      </div>

      {/* Filters */}
      <MotionSection delay={0.2} className="mt-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'critical', 'high', 'medium', 'low'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSeverityFilter(s)}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition-colors',
                  severityFilter === s
                    ? 'border-accent/30 bg-accent/10 text-accent'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground'
                )}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            {(['all', 'active', 'acknowledged', 'resolved'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition-colors',
                  statusFilter === s
                    ? 'border-accent/30 bg-accent/10 text-accent'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground'
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* Alert feed */}
      <MotionSection delay={0.25} className="mt-4">
        <div className="space-y-3">
          {filtered.map((alert, i) => {
            const config = severityConfig[alert.severity];
            return (
              <motion.div
                key={alert.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                whileHover={{ y: -1 }}
                onClick={() => setSelected(alert)}
                className={cn(
                  'group cursor-pointer overflow-hidden rounded-xl border bg-card p-4 transition-colors hover:bg-muted/20',
                  config.border
                )}
              >
                <div className="flex items-start gap-4">
                  {/* Severity indicator */}
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-lg',
                        config.bg,
                        config.color
                      )}
                    >
                      {alert.severity === 'critical' ? (
                        <AlertTriangle className="h-5 w-5" />
                      ) : alert.severity === 'info' ? (
                        <Eye className="h-5 w-5" />
                      ) : (
                        <ShieldAlert className="h-5 w-5" />
                      )}
                    </div>
                    {alert.status === 'active' && (
                      <StatusDot color={config.dot} />
                    )}
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <SeverityBadge
                        severity={alert.severity}
                        label={config.label}
                      />
                      <span className="font-mono text-xs text-muted-foreground">
                        {alert.id}
                      </span>
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                          alert.status === 'active' && 'bg-destructive/10 text-destructive',
                          alert.status === 'acknowledged' && 'bg-warning/10 text-warning',
                          alert.status === 'resolved' && 'bg-success/10 text-success'
                        )}
                      >
                        {alert.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-foreground">
                      {alert.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {alert.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {alert.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {timeAgo(alert.timestamp)}
                      </span>
                      {alert.cameraId && (
                        <span className="flex items-center gap-1">
                          <Cctv className="h-3 w-3" />
                          {alert.cameraId}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Sparkles className="h-3 w-3 text-accent" />
                        {alert.confidence}% confidence
                      </span>
                    </div>
                  </div>

                  {/* Confidence meter */}
                  <div className="hidden shrink-0 flex-col items-end gap-2 sm:flex">
                    <div className="relative h-12 w-12">
                      <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                        <circle
                          cx="18"
                          cy="18"
                          r="15"
                          fill="none"
                          stroke="hsl(var(--muted))"
                          strokeWidth="3"
                        />
                        <motion.circle
                          cx="18"
                          cy="18"
                          r="15"
                          fill="none"
                          stroke="hsl(var(--accent))"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray={`${(alert.confidence / 100) * 94.2} 94.2`}
                          initial={{ strokeDasharray: '0 94.2' }}
                          animate={{ strokeDasharray: `${(alert.confidence / 100) * 94.2} 94.2` }}
                          transition={{ delay: 0.3 + i * 0.04, duration: 0.8 }}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-foreground">
                        {alert.confidence}%
                      </span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                </div>
              </motion.div>
            );
          })}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16 text-center">
              <ShieldCheck className="h-10 w-10 text-success" />
              <p className="mt-3 text-sm font-medium text-foreground">
                No alerts match your filters
              </p>
              <p className="text-xs text-muted-foreground">
                All clear for the selected criteria
              </p>
            </div>
          )}
        </div>
      </MotionSection>

      {/* Detail drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex justify-end bg-background/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-full max-w-md overflow-y-auto border-l border-border bg-card"
            >
              {/* Header */}
              <div
                className={cn(
                  'flex items-center justify-between border-b border-border p-5',
                  severityConfig[selected.severity].bg
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-lg',
                      severityConfig[selected.severity].bg,
                      severityConfig[selected.severity].color
                    )}
                  >
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {selected.id}
                    </p>
                    <SeverityBadge
                      severity={selected.severity}
                      label={severityConfig[selected.severity].label}
                    />
                  </div>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Body */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-foreground">
                  {selected.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {selected.description}
                </p>

                {/* AI analysis */}
                <div className="mt-5 rounded-lg border border-accent/20 bg-accent/5 p-4">
                  <div className="flex items-center gap-2">
                    <Brain className="h-4 w-4 text-accent" />
                    <p className="text-sm font-semibold text-accent">
                      AI Analysis
                    </p>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Confidence</span>
                      <span className="font-mono font-semibold text-foreground">
                        {selected.confidence}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${selected.confidence}%` }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-accent"
                      />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Source</span>
                      <span className="font-medium text-foreground">
                        {selected.source}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Detected</span>
                      <span className="font-medium text-foreground">
                        {formatTime(selected.timestamp)} · {formatDate(selected.timestamp)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Details grid */}
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                      Location
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-sm font-medium text-foreground">
                      <MapPin className="h-3 w-3" />
                      {selected.location}
                    </p>
                  </div>
                  {selected.cameraId && (
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                        Camera
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-sm font-medium text-foreground">
                        <Cctv className="h-3 w-3" />
                        {selected.cameraId}
                      </p>
                    </div>
                  )}
                  {selected.acknowledgedBy && (
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                        Acknowledged By
                      </p>
                      <p className="mt-1 text-sm font-medium text-foreground">
                        {selected.acknowledgedBy}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                      Status
                    </p>
                    <p className="mt-1 text-sm font-medium capitalize text-foreground">
                      {selected.status}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-col gap-2">
                  {selected.status === 'active' && (
                    <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Acknowledge Alert
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    className="border-border bg-card text-foreground hover:bg-muted"
                  >
                    <Cctv className="mr-2 h-4 w-4" />
                    View Camera Feed
                  </Button>
                  <Button
                    variant="outline"
                    className="border-border bg-card text-foreground hover:bg-muted"
                  >
                    <FileText className="mr-2 h-4 w-4" />
                    Generate Incident Report
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AppShell>
  );
}
