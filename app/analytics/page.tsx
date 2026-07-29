'use client';

import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  Legend,
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Download,
  Calendar,
  Filter,
  Activity,
  Target,
  Zap,
  Eye,
} from 'lucide-react';
import { AppShell } from '@/components/app-shell';
import { PageHeader } from '@/components/page-header';
import { MotionSection } from '@/components/motion';
import { AnimatedNumber } from '@/components/animated-number';
import { Button } from '@/components/ui/button';
import {
  threatTrendData,
  zoneDistributionData,
  accessFlowData,
  systemHealthData,
} from '@/lib/data';

const detectionAccuracyData = [
  { name: 'Person Detection', value: 96.4, fill: 'hsl(var(--chart-2))' },
  { name: 'Face Recognition', value: 91.2, fill: 'hsl(var(--chart-1))' },
  { name: 'Object Detection', value: 94.8, fill: 'hsl(var(--chart-3))' },
  { name: 'Anomaly Detection', value: 88.7, fill: 'hsl(var(--chart-4))' },
  { name: 'Loitering', value: 82.3, fill: 'hsl(var(--chart-5))' },
];

const weeklyComparisonData = [
  { day: 'Mon', this: 42, last: 38 },
  { day: 'Tue', this: 55, last: 44 },
  { day: 'Wed', this: 48, last: 52 },
  { day: 'Thu', this: 67, last: 49 },
  { day: 'Fri', this: 71, last: 58 },
  { day: 'Sat', this: 34, last: 29 },
  { day: 'Sun', this: 28, last: 31 },
];

export default function AnalyticsPage() {
  return (
    <AppShell>
      <PageHeader
        title="Security Analytics"
        subtitle="Trends, detection performance, and operational intelligence"
        icon={<BarChart3 className="h-5 w-5" />}
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              className="border-border bg-card text-secondary hover:text-foreground"
            >
              <Calendar className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Last 7 days</span>
              <span className="sm:hidden">7d</span>
            </Button>
            <Button
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Download className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </>
        }
      />

      {/* Summary stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          {
            label: 'Total Alerts',
            value: 348,
            trend: 12,
            positive: false,
            icon: Activity,
          },
          {
            label: 'Detection Rate',
            value: 94.2,
            suffix: '%',
            trend: 3.4,
            positive: true,
            icon: Target,
          },
          {
            label: 'Avg Response',
            value: 4.8,
            suffix: 'm',
            trend: 18,
            positive: true,
            icon: Zap,
          },
          {
            label: 'Camera Coverage',
            value: 95.4,
            suffix: '%',
            trend: 1.2,
            positive: true,
            icon: Eye,
          },
        ].map((stat, i) => (
          <MotionSection key={stat.label} delay={i * 0.05}>
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <stat.icon className="h-5 w-5 text-muted-foreground" />
                <span
                  className={`flex items-center gap-1 text-xs font-medium ${
                    stat.positive ? 'text-success' : 'text-destructive'
                  }`}
                >
                  {stat.positive ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {stat.trend}%
                </span>
              </div>
              <div className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
                <AnimatedNumber
                  value={stat.value}
                  format={(n) =>
                    stat.suffix === '%'
                      ? `${n.toFixed(1)}%`
                      : stat.suffix === 'm'
                        ? `${n.toFixed(1)}m`
                        : Math.round(n).toLocaleString()
                  }
                />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          </MotionSection>
        ))}
      </div>

      {/* Weekly comparison + Zone distribution */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <MotionSection delay={0.2} className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Weekly Alert Comparison
                </h2>
                <p className="text-sm text-muted-foreground">
                  This week vs. last week
                </p>
              </div>
              <div className="hidden items-center gap-4 sm:flex">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                  <span className="text-xs text-muted-foreground">
                    This week
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
                  <span className="text-xs text-muted-foreground">
                    Last week
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyComparisonData} barGap={4}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="hsl(var(--border))"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="day"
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
                    cursor={{ fill: 'hsl(var(--muted) / 0.3)' }}
                    contentStyle={{
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '0.75rem',
                      fontSize: '12px',
                      color: 'hsl(var(--foreground))',
                    }}
                  />
                  <Bar
                    dataKey="last"
                    fill="hsl(var(--muted-foreground) / 0.3)"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={28}
                  />
                  <Bar
                    dataKey="this"
                    fill="hsl(var(--accent))"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={28}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </MotionSection>

        <MotionSection delay={0.25}>
          <div className="h-full rounded-xl border border-border bg-card p-5">
            <h2 className="text-lg font-semibold text-foreground">
              Events by Zone
            </h2>
            <p className="text-sm text-muted-foreground">Distribution</p>
            <div className="mt-2 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={zoneDistributionData}
                    dataKey="events"
                    nameKey="zone"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={3}
                    stroke="hsl(var(--card))"
                    strokeWidth={2}
                  >
                    {zoneDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '0.75rem',
                      fontSize: '12px',
                      color: 'hsl(var(--foreground))',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 space-y-2">
              {zoneDistributionData.map((z) => (
                <div
                  key={z.zone}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-sm"
                      style={{ backgroundColor: z.fill }}
                    />
                    <span className="text-muted-foreground">{z.zone}</span>
                  </div>
                  <span className="font-mono font-semibold tabular-nums text-foreground">
                    {z.events}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>
      </div>

      {/* Access flow + Detection accuracy */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <MotionSection delay={0.3} className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Access Flow — Granted vs Denied
                </h2>
                <p className="text-sm text-muted-foreground">
                  Hourly breakdown across all entry points
                </p>
              </div>
            </div>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={accessFlowData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="hsl(var(--border))"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="hour"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `${v}:00`}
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
                  />
                  <Line
                    type="monotone"
                    dataKey="granted"
                    stroke="hsl(var(--success))"
                    strokeWidth={2.5}
                    dot={{ fill: 'hsl(var(--success))', r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="denied"
                    stroke="hsl(var(--destructive))"
                    strokeWidth={2.5}
                    dot={{ fill: 'hsl(var(--destructive))', r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </MotionSection>

        <MotionSection delay={0.35}>
          <div className="h-full rounded-xl border border-border bg-card p-5">
            <h2 className="text-lg font-semibold text-foreground">
              AI Detection Accuracy
            </h2>
            <p className="text-sm text-muted-foreground">
              Model performance by category
            </p>
            <div className="mt-4 space-y-3">
              {detectionAccuracyData.map((d, i) => (
                <motion.div
                  key={d.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.06 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">
                      {d.name}
                    </span>
                    <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                      {d.value}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${d.value}%` }}
                      transition={{
                        delay: 0.45 + i * 0.06,
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: d.fill }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </MotionSection>
      </div>

      {/* 24h trend */}
      <MotionSection delay={0.4} className="mt-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Threat Severity Timeline
              </h2>
              <p className="text-sm text-muted-foreground">
                Stacked alerts over 24 hours
              </p>
            </div>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={threatTrendData} stackOffset="sign">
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
                  cursor={{ fill: 'hsl(var(--muted) / 0.3)' }}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.75rem',
                    fontSize: '12px',
                    color: 'hsl(var(--foreground))',
                  }}
                />
                <Bar dataKey="critical" stackId="a" fill="hsl(var(--destructive))" radius={[2, 2, 0, 0]} maxBarSize={32} />
                <Bar dataKey="high" stackId="a" fill="hsl(var(--warning))" maxBarSize={32} />
                <Bar dataKey="medium" stackId="a" fill="hsl(var(--info))" maxBarSize={32} />
                <Bar dataKey="low" stackId="a" fill="hsl(var(--secondary) / 0.5)" radius={[0, 0, 2, 2]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </MotionSection>
    </AppShell>
  );
}
