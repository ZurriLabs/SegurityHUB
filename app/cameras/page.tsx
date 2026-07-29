'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
  Cctv,
  Maximize2,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Settings,
  Grid2x2,
  Grid3x3,
  MapPin,
  HardDrive,
  Activity,
  AlertTriangle,
  X,
} from 'lucide-react';
import { AppShell } from '@/components/app-shell';
import { PageHeader } from '@/components/page-header';
import { MotionSection } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { mockCameras, cameraStatusConfig } from '@/lib/data';

function CameraTile({
  camera,
  onSelect,
  index,
}: {
  camera: (typeof mockCameras)[0];
  onSelect: () => void;
  index: number;
}) {
  const config = cameraStatusConfig[camera.status];
  const isLive = camera.lastMotion === 'Live';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.04, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
      onClick={onSelect}
      className="group relative cursor-pointer overflow-hidden rounded-xl border border-border bg-card"
    >
      {/* Video feed placeholder */}
      <div className="relative aspect-video bg-gradient-to-br from-background to-card">
        {/* Scan line effect for live cameras */}
        {isLive && camera.status !== 'offline' && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute inset-x-0 h-px bg-accent/20 scan-line" />
          </div>
        )}

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-grid opacity-20" />

        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          {camera.status === 'offline' ? (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <AlertTriangle className="h-8 w-8" />
              <span className="text-xs font-medium">Feed Unavailable</span>
            </div>
          ) : (
            <Cctv className="h-10 w-10 text-muted-foreground/30 transition-opacity group-hover:opacity-0" />
          )}
        </div>

        {/* Top overlay */}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          {camera.status !== 'offline' && (
            <span className="flex items-center gap-1.5 rounded-md bg-background/80 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-destructive backdrop-blur-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-destructive" />
              </span>
              {isLive ? 'LIVE' : 'REC'}
            </span>
          )}
          <span className="rounded-md bg-background/60 px-2 py-1 font-mono text-[10px] font-medium text-muted-foreground backdrop-blur-sm">
            {camera.id}
          </span>
        </div>

        {/* Top right status */}
        <div className="absolute right-3 top-3">
          <span
            className={cn(
              'flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-semibold backdrop-blur-sm',
              config.bg,
              config.color
            )}
          >
            <span className={cn('h-1.5 w-1.5 rounded-full', config.dot)} />
            {config.label}
          </span>
        </div>

        {/* Hover controls */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 opacity-0 transition-opacity group-hover:opacity-100">
          <button className="flex h-8 w-8 items-center justify-center rounded-md bg-background/80 text-muted-foreground backdrop-blur-sm hover:text-foreground">
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Info bar */}
      <div className="flex items-center justify-between border-t border-border px-3 py-2.5">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">
            {camera.name}
          </p>
          <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
            <MapPin className="h-3 w-3 shrink-0" />
            {camera.location}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3 text-xs text-muted-foreground">
          <span className="hidden font-mono sm:inline">{camera.resolution}</span>
          <span className="flex items-center gap-1">
            <HardDrive className="h-3 w-3" />
            {camera.storage}%
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function CamerasPage() {
  const [selected, setSelected] = useState<(typeof mockCameras)[0] | null>(null);
  const [gridSize, setGridSize] = useState<'2x2' | '3x3'>('2x2');

  const onlineCount = mockCameras.filter((c) => c.status !== 'offline').length;
  const recordingCount = mockCameras.filter((c) => c.status === 'recording').length;
  const warningCount = mockCameras.filter((c) => c.status === 'warning').length;

  return (
    <AppShell>
      <PageHeader
        title="Camera Monitoring"
        subtitle="Live feeds across all zones — real-time surveillance grid"
        icon={<Cctv className="h-5 w-5" />}
        actions={
          <>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-destructive" />
              </span>
              <span className="text-xs font-medium text-foreground">
                {recordingCount} Recording
              </span>
            </div>
            <div className="hidden items-center rounded-lg border border-border bg-card p-1 sm:flex">
              <button
                onClick={() => setGridSize('2x2')}
                className={cn(
                  'flex h-7 w-7 items-center justify-center rounded-md transition-colors',
                  gridSize === '2x2'
                    ? 'bg-accent/15 text-accent'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Grid2x2 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setGridSize('3x3')}
                className={cn(
                  'flex h-7 w-7 items-center justify-center rounded-md transition-colors',
                  gridSize === '3x3'
                    ? 'bg-accent/15 text-accent'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Grid3x3 className="h-4 w-4" />
              </button>
            </div>
          </>
        }
      />

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          { label: 'Total Cameras', value: mockCameras.length, icon: Cctv, color: 'text-foreground' },
          { label: 'Online', value: onlineCount, icon: Activity, color: 'text-success' },
          { label: 'Recording', value: recordingCount, icon: Cctv, color: 'text-accent' },
          { label: 'Issues', value: warningCount, icon: AlertTriangle, color: 'text-warning' },
        ].map((stat, i) => (
          <MotionSection key={stat.label} delay={i * 0.05}>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted/40">
                  <stat.icon className={cn('h-4 w-4', stat.color)} />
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

      {/* Camera grid */}
      <MotionSection delay={0.2} className="mt-4">
        <div
          className={cn(
            'grid gap-3 sm:gap-4',
            gridSize === '2x2'
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          )}
        >
          {mockCameras.map((cam, i) => (
            <CameraTile
              key={cam.id}
              camera={cam}
              index={i}
              onSelect={() => setSelected(cam)}
            />
          ))}
        </div>
      </MotionSection>

      {/* Camera detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
            >
              {/* Feed */}
              <div className="relative aspect-video bg-gradient-to-br from-background to-card">
                <div className="absolute inset-0 bg-grid opacity-20" />
                {selected.status !== 'offline' && (
                  <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute inset-x-0 h-px bg-accent/20 scan-line" />
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center">
                  {selected.status === 'offline' ? (
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <AlertTriangle className="h-12 w-12" />
                      <span className="text-sm font-medium">
                        Feed Unavailable
                      </span>
                    </div>
                  ) : (
                    <Cctv className="h-16 w-16 text-muted-foreground/20" />
                  )}
                </div>
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  {selected.status !== 'offline' && (
                    <span className="flex items-center gap-1.5 rounded-md bg-background/80 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-destructive backdrop-blur-sm">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-destructive" />
                      </span>
                      LIVE
                    </span>
                  )}
                  <span className="rounded-md bg-background/60 px-2 py-1 font-mono text-xs text-muted-foreground backdrop-blur-sm">
                    {selected.id}
                  </span>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-md bg-background/80 text-muted-foreground backdrop-blur-sm hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between border-t border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <Button size="icon" variant="ghost" className="h-9 w-9 rounded-lg border border-border bg-card">
                    <Pause className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-9 w-9 rounded-lg border border-border bg-card">
                    <Volume2 className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-9 w-9 rounded-lg border border-border bg-card">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="font-mono">{selected.resolution}</span>
                  <span>·</span>
                  <span className="font-mono">{selected.fps} FPS</span>
                  <span>·</span>
                  <span>{selected.zone}</span>
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-4 border-t border-border p-4 sm:grid-cols-4">
                {[
                  { label: 'Location', value: selected.location },
                  { label: 'Zone', value: selected.zone },
                  { label: 'Storage Used', value: `${selected.storage}%` },
                  { label: 'Last Motion', value: selected.lastMotion },
                ].map((d) => (
                  <div key={d.label}>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                      {d.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {d.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AppShell>
  );
}
