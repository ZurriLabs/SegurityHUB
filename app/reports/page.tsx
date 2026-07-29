'use client';

import { motion } from 'framer-motion';
import {
  FileText,
  Download,
  Calendar,
  Plus,
  FileCheck,
  Clock,
  Loader2,
  AlertTriangle,
  Shield,
  BarChart3,
  FileSearch,
  Filter,
} from 'lucide-react';
import { AppShell } from '@/components/app-shell';
import { PageHeader } from '@/components/page-header';
import { MotionSection } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { mockReports, formatDate } from '@/lib/data';

const typeConfig: Record<
  string,
  { label: string; color: string; bg: string; icon: typeof FileText }
> = {
  incident: { label: 'Incident', color: 'text-destructive', bg: 'bg-destructive/10', icon: AlertTriangle },
  compliance: { label: 'Compliance', color: 'text-info', bg: 'bg-info/10', icon: Shield },
  audit: { label: 'Audit', color: 'text-accent', bg: 'bg-accent/10', icon: FileSearch },
  summary: { label: 'Summary', color: 'text-success', bg: 'bg-success/10', icon: BarChart3 },
  threat: { label: 'Threat', color: 'text-warning', bg: 'bg-warning/10', icon: AlertTriangle },
};

const statusConfig: Record<
  string,
  { label: string; color: string; icon: typeof FileCheck }
> = {
  ready: { label: 'Ready', color: 'text-success', icon: FileCheck },
  generating: { label: 'Generating', color: 'text-warning', icon: Loader2 },
  scheduled: { label: 'Scheduled', color: 'text-muted-foreground', icon: Clock },
};

export default function ReportsPage() {
  const readyCount = mockReports.filter((r) => r.status === 'ready').length;
  const generatingCount = mockReports.filter((r) => r.status === 'generating').length;
  const scheduledCount = mockReports.filter((r) => r.status === 'scheduled').length;

  return (
    <AppShell>
      <PageHeader
        title="Reports & Intelligence"
        subtitle="Generate, schedule, and export security reports"
        icon={<FileText className="h-5 w-5" />}
        actions={
          <Button
            size="sm"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Plus className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">New Report</span>
            <span className="sm:hidden">New</span>
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          { label: 'Total Reports', value: mockReports.length, icon: FileText, color: 'text-foreground' },
          { label: 'Ready', value: readyCount, icon: FileCheck, color: 'text-success' },
          { label: 'Generating', value: generatingCount, icon: Loader2, color: 'text-warning' },
          { label: 'Scheduled', value: scheduledCount, icon: Clock, color: 'text-muted-foreground' },
        ].map((stat, i) => (
          <MotionSection key={stat.label} delay={i * 0.05}>
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted/40">
                  <stat.icon className={cn('h-4 w-4', stat.color, stat.label === 'Generating' && 'animate-spin')} />
                </div>
                <div>
                  <p className={cn('text-2xl font-semibold', stat.color)}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </div>
          </MotionSection>
        ))}
      </div>

      {/* Quick generate */}
      <MotionSection delay={0.2} className="mt-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold text-foreground">
            Quick Generate
          </h2>
          <p className="text-sm text-muted-foreground">
            Create a report from a template
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { type: 'summary', label: 'Threat Summary', desc: 'Weekly overview' },
              { type: 'incident', label: 'Incident Report', desc: 'Single event' },
              { type: 'compliance', label: 'Compliance', desc: 'SOC 2 / ISO' },
              { type: 'audit', label: 'Audit Trail', desc: 'Access logs' },
              { type: 'threat', label: 'Threat Intel', desc: 'AI analysis' },
            ].map((tpl, i) => {
              const config = typeConfig[tpl.type];
              return (
                <motion.button
                  key={tpl.type}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.04 }}
                  whileHover={{ y: -2 }}
                  className="group flex flex-col items-start gap-2 rounded-lg border border-border bg-muted/20 p-4 text-left transition-colors hover:border-accent/30 hover:bg-accent/5"
                >
                  <div
                    className={cn(
                      'flex h-9 w-9 items-center justify-center rounded-lg',
                      config.bg,
                      config.color
                    )}
                  >
                    <config.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {tpl.label}
                    </p>
                    <p className="text-xs text-muted-foreground">{tpl.desc}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </MotionSection>

      {/* Reports list */}
      <MotionSection delay={0.3} className="mt-4">
        <div className="rounded-xl border border-border bg-card">
          <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Report Library
              </h2>
              <p className="text-sm text-muted-foreground">
                {mockReports.length} reports available
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-border bg-card text-secondary hover:text-foreground"
              >
                <Filter className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Filter</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-border bg-card text-secondary hover:text-foreground"
              >
                <Calendar className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Date Range</span>
                <span className="sm:hidden">Date</span>
              </Button>
            </div>
          </div>
          <div className="divide-y divide-border">
            {mockReports.map((report, i) => {
              const type = typeConfig[report.type];
              const status = statusConfig[report.status];
              return (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.04 }}
                  className="group flex items-center gap-4 p-4 transition-colors hover:bg-muted/30"
                >
                  <div
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border',
                      type.bg,
                      type.color,
                      'border-transparent'
                    )}
                  >
                    <type.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium text-foreground">
                        {report.title}
                      </p>
                      <span
                        className={cn(
                          'hidden rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide sm:inline',
                          type.bg,
                          type.color
                        )}
                      >
                        {type.label}
                      </span>
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                      <span>{report.period}</span>
                      <span>·</span>
                      <span>by {report.author}</span>
                      {report.status === 'ready' && (
                        <>
                          <span>·</span>
                          <span>{report.size}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium',
                        status.color
                      )}
                    >
                      <status.icon
                        className={cn(
                          'h-3 w-3',
                          report.status === 'generating' && 'animate-spin'
                        )}
                      />
                      <span className="hidden sm:inline">{status.label}</span>
                    </span>
                    {report.status === 'ready' ? (
                      <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-accent">
                        <Download className="h-4 w-4" />
                      </button>
                    ) : (
                      <div className="h-8 w-8" />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </MotionSection>
    </AppShell>
  );
}
