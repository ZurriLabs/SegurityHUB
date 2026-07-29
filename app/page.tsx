'use client';

import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from 'recharts';
import {
  ShieldAlert,
  Cctv,
  DoorOpen,
  Activity,
  ArrowUpRight,
  MapPin,
  Clock,
  ChevronRight,
  Cpu,
  HardDrive,
  Wifi,
  Radio,
} from 'lucide-react';
import { AppShell } from '@/components/app-shell';
import { PageHeader } from '@/components/page-header';
import { KpiCard, SeverityBadge, StatusDot } from '@/components/security-primitives';
import { AnimatedNumber } from '@/components/animated-number';
import { MotionSection } from '@/components/motion';
import {
  mockAlerts,
  threatTrendData,
  systemHealthData,
  severityConfig,
  timeAgo,
} from '@/lib/data';
import { LayoutDashboard } from 'lucide-react';
import Link from 'next/link';

const healthIcons: Record<string, typeof Cpu> = {
  Cameras: Cctv,
  Sensors: Radio,
  'AI Engine': Cpu,
  Storage: HardDrive,
  Network: Wifi,
};

export default function DashboardPage() {
  const activeAlerts = mockAlerts.filter((a) => a.status === 'active');
  const criticalCount = mockAlerts.filter(
    (a) => a.severity === 'critical' && a.status === 'active'
  ).length;

  return (
    <AppShell>
      <PageHeader
        title="Operations Dashboard"
        subtitle="Real-time situational awareness across all zones and systems"
        icon={<LayoutDashboard className="h-5 w-5" />}
        actions={
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <span className="text-xs font-medium text-foreground">
              Live Monitoring Active
            </span>
          </div>
        }
      />

      {/* KPI Row */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <MotionSection delay={0}>
          <KpiCard
            label="Active Threats"
            value={activeAlerts.length}
            icon={ShieldAlert}
            trend={{ value: 12, positive: false }}
            accent={criticalCount > 0}
          />
        </MotionSection>
        <MotionSection delay={0.05}>
          <KpiCard
            label="Cameras Online"
            value={42}
            unit="/ 44"
            icon={Cctv}
            trend={{ value: 2, positive: false }}
          />
        </MotionSection>
        <MotionSection delay={0.1}>
          <KpiCard
            label="Access Events Today"
            value={1247}
            icon={DoorOpen}
            trend={{ value: 8, positive: true }}
          />
        </MotionSection>
        <MotionSection delay={0.15}>
          <KpiCard
            label="System Uptime"
            value={99.97}
            unit="%"
            icon={Activity}
            format={(n) => n.toFixed(2)}
            trend={{ value: 0.03, positive: true }}
          />
        </MotionSection>
      </div>

      {/* Main grid */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Threat trend chart */}
        <MotionSection delay={0.2} className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Threat Activity — 24h
                </h2>
                <p className="text-sm text-muted-foreground">
                  Alerts by severity over the last 24 hours
                </p>
              </div>
              <div className="hidden items-center gap-4 sm:flex">
                {(['critical', 'high', 'medium', 'low'] as const).map((s) => (
                  <div key={s} className="flex items-center gap-1.5">
                    <span
                      className={`h-2 w-2 rounded-full ${severityConfig[s].dot}`}
                    />
                    <span className="text-xs text-muted-foreground capitalize">
                      {s}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={threatTrendData}>
                  <defs>
                    <linearGradient id="critGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor="hsl(var(--destructive))"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor="hsl(var(--destructive))"
                        stopOpacity={0}
                      />
                    </linearGradient>
                    <linearGradient id="highGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor="hsl(var(--warning))"
                        stopOpacity={0.25}
                      />
                      <stop
                        offset="95%"
                        stopColor="hsl(var(--warning))"
                        stopOpacity={0}
                      />
                    </linearGradient>
                    <linearGradient id="medGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor="hsl(var(--info))"
                        stopOpacity={0.2}
                      />
                      <stop
                        offset="95%"
                        stopColor="hsl(var(--info))"
                        stopOpacity={0}
                      />
                    </linearGradient>
                    <linearGradient id="lowGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor="hsl(var(--secondary))"
                        stopOpacity={0.15}
                      />
                      <stop
                        offset="95%"
                        stopColor="hsl(var(--secondary))"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="hsl(var(--border))"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="time"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    width={28}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '0.75rem',
                      fontSize: '12px',
                      color: 'hsl(var(--foreground))',
                    }}
                    labelStyle={{ color: 'hsl(var(--muted-foreground))' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="low"
                    stackId="1"
                    stroke="hsl(var(--secondary))"
                    fill="url(#lowGrad)"
                    strokeWidth={1.5}
                  />
                  <Area
                    type="monotone"
                    dataKey="medium"
                    stackId="1"
                    stroke="hsl(var(--info))"
                    fill="url(#medGrad)"
                    strokeWidth={1.5}
                  />
                  <Area
                    type="monotone"
                    dataKey="high"
                    stackId="1"
                    stroke="hsl(var(--warning))"
                    fill="url(#highGrad)"
                    strokeWidth={1.5}
                  />
                  <Area
                    type="monotone"
                    dataKey="critical"
                    stackId="1"
                    stroke="hsl(var(--destructive))"
                    fill="url(#critGrad)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </MotionSection>

        {/* System health */}
        <MotionSection delay={0.25}>
          <div className="h-full rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">
                System Health
              </h2>
              <span className="rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-semibold text-success">
                Optimal
              </span>
            </div>
            <div className="mt-5 space-y-4">
              {systemHealthData.map((item, i) => {
                const Icon = healthIcons[item.metric] || Cpu;
                const color =
                  item.value >= 95
                    ? 'hsl(var(--success))'
                    : item.value >= 80
                      ? 'hsl(var(--accent))'
                      : 'hsl(var(--warning))';
                return (
                  <motion.div
                    key={item.metric}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.06 }}
                    className="flex items-center gap-3"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/40 text-muted-foreground">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">
                          {item.metric}
                        </span>
                        <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                          {item.value}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.value}%` }}
                          transition={{
                            delay: 0.4 + i * 0.06,
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: color }}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </MotionSection>
      </div>

      {/* Active alerts + Zone overview */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Active alerts feed */}
        <MotionSection delay={0.3} className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border p-5">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Priority Alert Feed
                </h2>
                <p className="text-sm text-muted-foreground">
                  {activeAlerts.length} active · {criticalCount} critical
                </p>
              </div>
              <Link
                href="/alerts"
                className="flex items-center gap-1 text-sm font-medium text-accent hover:text-accent/80"
              >
                View all
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="divide-y divide-border">
              {mockAlerts.slice(0, 5).map((alert, i) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.05 }}
                  className="group flex items-start gap-4 p-4 transition-colors hover:bg-muted/30"
                >
                  <div className="mt-0.5">
                    <StatusDot
                      color={severityConfig[alert.severity].dot}
                      pulse={alert.status === 'active'}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <SeverityBadge
                        severity={alert.severity}
                        label={severityConfig[alert.severity].label}
                      />
                      <span className="font-mono text-xs text-muted-foreground">
                        {alert.id}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-foreground">
                      {alert.title}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {alert.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {timeAgo(alert.timestamp)}
                      </span>
                      <span>{alert.source}</span>
                    </div>
                  </div>
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </motion.div>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* Zone status */}
        <MotionSection delay={0.35}>
          <div className="h-full rounded-xl border border-border bg-card p-5">
            <h2 className="text-lg font-semibold text-foreground">
              Zone Status
            </h2>
            <p className="text-sm text-muted-foreground">
              Security posture by zone
            </p>
            <div className="mt-4 space-y-3">
              {[
                { zone: 'Perimeter', status: 'secured', color: 'success', events: 3 },
                { zone: 'Restricted', status: 'alert', color: 'destructive', events: 1 },
                { zone: 'Public', status: 'secured', color: 'success', events: 0 },
                { zone: 'Logistics', status: 'warning', color: 'warning', events: 2 },
                { zone: 'Parking', status: 'secured', color: 'success', events: 0 },
              ].map((z, i) => (
                <motion.div
                  key={z.zone}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  className="flex items-center justify-between rounded-lg border border-border bg-muted/20 p-3"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-2 w-2 rounded-full bg-${z.color}`}
                    />
                    <span className="text-sm font-medium text-foreground">
                      {z.zone}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">
                      {z.events} event{z.events !== 1 ? 's' : ''}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                        z.status === 'secured'
                          ? 'bg-success/10 text-success'
                          : z.status === 'alert'
                            ? 'bg-destructive/10 text-destructive'
                            : 'bg-warning/10 text-warning'
                      }`}
                    >
                      {z.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </MotionSection>
      </div>
    </AppShell>
  );
}
