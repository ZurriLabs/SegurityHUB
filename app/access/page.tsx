'use client';

import { motion } from 'framer-motion';
import {
  DoorOpen,
  CheckCircle2,
  XCircle,
  Fingerprint,
  CreditCard,
  Smartphone,
  KeyRound,
  Search,
  Download,
  Shield,
  Lock,
  Unlock,
  Clock,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import { AppShell } from '@/components/app-shell';
import { PageHeader } from '@/components/page-header';
import { MotionSection } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { mockAccessEvents, formatTime, formatDate } from '@/lib/data';

const methodIcons: Record<string, typeof CreditCard> = {
  card: CreditCard,
  biometric: Fingerprint,
  pin: KeyRound,
  mobile: Smartphone,
};

const zones = [
  {
    name: 'Perimeter',
    doors: 8,
    secured: true,
    lastEvent: '12 min ago',
    accessToday: 142,
    color: 'success',
  },
  {
    name: 'Restricted',
    doors: 6,
    secured: true,
    lastEvent: '4 min ago',
    accessToday: 38,
    color: 'accent',
  },
  {
    name: 'Public',
    doors: 4,
    secured: true,
    lastEvent: '1 min ago',
    accessToday: 287,
    color: 'info',
  },
  {
    name: 'Logistics',
    doors: 5,
    secured: false,
    lastEvent: '18 min ago',
    accessToday: 64,
    color: 'warning',
  },
  {
    name: 'Parking',
    doors: 3,
    secured: true,
    lastEvent: '3 min ago',
    accessToday: 96,
    color: 'success',
  },
];

export default function AccessControlPage() {
  const granted = mockAccessEvents.filter((e) => e.result === 'granted').length;
  const denied = mockAccessEvents.filter((e) => e.result === 'denied').length;

  return (
    <AppShell>
      <PageHeader
        title="Access Control"
        subtitle="Door activity, zone security, and credential management"
        icon={<DoorOpen className="h-5 w-5" />}
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              className="border-border bg-card text-secondary hover:text-foreground"
            >
              <Download className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Export Log</span>
              <span className="sm:hidden">Export</span>
            </Button>
            <Button
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Shield className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Lock All Zones</span>
              <span className="sm:hidden">Lock All</span>
            </Button>
          </>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <MotionSection delay={0}>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/40 text-info">
                <DoorOpen className="h-5 w-5" />
              </div>
              <span className="text-xs text-muted-foreground">26 total</span>
            </div>
            <p className="mt-3 text-3xl font-semibold text-foreground">26</p>
            <p className="text-sm text-muted-foreground">Active Doors</p>
          </div>
        </MotionSection>
        <MotionSection delay={0.05}>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/40 text-success">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <span className="flex items-center gap-1 text-xs font-medium text-success">
                <TrendingUp className="h-3 w-3" /> 97.2%
              </span>
            </div>
            <p className="mt-3 text-3xl font-semibold text-foreground">
              {granted}
            </p>
            <p className="text-sm text-muted-foreground">Granted Today</p>
          </div>
        </MotionSection>
        <MotionSection delay={0.1}>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/40 text-destructive">
                <XCircle className="h-5 w-5" />
              </div>
              <span className="flex items-center gap-1 text-xs font-medium text-destructive">
                <TrendingUp className="h-3 w-3" /> 2.8%
              </span>
            </div>
            <p className="mt-3 text-3xl font-semibold text-foreground">
              {denied}
            </p>
            <p className="text-sm text-muted-foreground">Denied Today</p>
          </div>
        </MotionSection>
        <MotionSection delay={0.15}>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/40 text-accent">
                <Lock className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
                Secured
              </span>
            </div>
            <p className="mt-3 text-3xl font-semibold text-foreground">4/5</p>
            <p className="text-sm text-muted-foreground">Zones Locked</p>
          </div>
        </MotionSection>
      </div>

      {/* Zones + Access log */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Zone cards */}
        <MotionSection delay={0.2} className="lg:col-span-1">
          <div className="h-full rounded-xl border border-border bg-card p-5">
            <h2 className="text-lg font-semibold text-foreground">
              Zone Security
            </h2>
            <p className="text-sm text-muted-foreground">
              Door groups and lock status
            </p>
            <div className="mt-4 space-y-3">
              {zones.map((zone, i) => (
                <motion.div
                  key={zone.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                  className="rounded-lg border border-border bg-muted/20 p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={cn(
                          'flex h-8 w-8 items-center justify-center rounded-lg',
                          zone.secured
                            ? 'bg-success/10 text-success'
                            : 'bg-warning/10 text-warning'
                        )}
                      >
                        {zone.secured ? (
                          <Lock className="h-4 w-4" />
                        ) : (
                          <Unlock className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {zone.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {zone.doors} doors
                        </p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                        zone.secured
                          ? 'bg-success/10 text-success'
                          : 'bg-warning/10 text-warning'
                      )}
                    >
                      {zone.secured ? 'Locked' : 'Open'}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {zone.lastEvent}
                    </span>
                    <span className="font-mono font-medium text-foreground">
                      {zone.accessToday} today
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* Access log */}
        <MotionSection delay={0.25} className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card">
            <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Access Event Log
                </h2>
                <p className="text-sm text-muted-foreground">
                  Real-time credential events
                </p>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search events…"
                  className="h-9 w-full rounded-lg border border-border bg-card/50 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent/40 focus:outline-none focus:ring-1 focus:ring-accent/30 sm:w-56"
                />
              </div>
            </div>
            <div className="divide-y divide-border">
              {mockAccessEvents.map((event, i) => {
                const MethodIcon = methodIcons[event.method];
                const isGranted = event.result === 'granted';
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.04 }}
                    className="group flex items-center gap-3 p-4 transition-colors hover:bg-muted/30"
                  >
                    <div
                      className={cn(
                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border',
                        isGranted
                          ? 'border-success/20 bg-success/10 text-success'
                          : 'border-destructive/20 bg-destructive/10 text-destructive'
                      )}
                    >
                      <MethodIcon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-medium text-foreground">
                          {event.person}
                        </p>
                        <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
                          {event.credential}
                        </span>
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {event.door}
                        </span>
                        <span className="capitalize">{event.method}</span>
                        {event.reason && (
                          <span className="text-destructive">
                            · {event.reason}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold',
                          isGranted
                            ? 'bg-success/10 text-success'
                            : 'bg-destructive/10 text-destructive'
                        )}
                      >
                        {isGranted ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <XCircle className="h-3 w-3" />
                        )}
                        {isGranted ? 'Granted' : 'Denied'}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {formatTime(event.timestamp)}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </MotionSection>
      </div>
    </AppShell>
  );
}
