'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Search, Bell, Command, ChevronDown } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function Topbar() {
  const [time, setTime] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/80 px-4 backdrop-blur-xl lg:px-8">
      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <div className="group relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-accent" />
          <input
            type="text"
            placeholder="Search cameras, alerts, users…"
            className="h-9 w-full rounded-lg border border-border bg-card/50 pl-9 pr-16 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent/40 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors"
          />
          <kbd className="absolute right-2.5 top-1/2 hidden -translate-y-1/2 items-center gap-0.5 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:flex">
            <Command className="h-2.5 w-2.5" />K
          </kbd>
        </div>
      </div>

      {/* Right cluster */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Live clock */}
        <div className="hidden items-center gap-2 rounded-lg border border-border bg-card/50 px-3 py-1.5 md:flex">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          <span className="font-mono text-sm font-medium tabular-nums text-foreground">
            {time}
          </span>
          <span className="text-xs text-muted-foreground">UTC</span>
        </div>

        {/* Notifications */}
        <DropdownMenu open={notifOpen} onOpenChange={setNotifOpen}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 rounded-lg border border-border bg-card/50 hover:bg-muted"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-white">
                3
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-80 rounded-xl border-border bg-popover p-0"
          >
            <DropdownMenuLabel className="flex items-center justify-between px-4 py-3 text-sm font-semibold">
              Notifications
              <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-[10px] font-bold text-destructive">
                3 NEW
              </span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border" />
            <div className="max-h-80 overflow-y-auto">
              {[
                {
                  title: 'Unauthorized person detected',
                  meta: 'Server Room Corridor B · 2 min ago',
                  severity: 'critical' as const,
                },
                {
                  title: 'Tailgating at North Entrance',
                  meta: 'North Entrance · 28 min ago',
                  severity: 'high' as const,
                },
                {
                  title: 'Camera signal degradation',
                  meta: 'Loading Dock East · 54 min ago',
                  severity: 'medium' as const,
                },
              ].map((n, i) => (
                <DropdownMenuItem
                  key={i}
                  className="flex items-start gap-3 px-4 py-3 text-sm focus:bg-muted/50"
                >
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                      n.severity === 'critical'
                        ? 'bg-destructive'
                        : n.severity === 'high'
                          ? 'bg-warning'
                          : 'bg-info'
                    }`}
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium text-foreground">
                      {n.title}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {n.meta}
                    </span>
                  </div>
                </DropdownMenuItem>
              ))}
            </div>
            <DropdownMenuSeparator className="bg-border" />
            <DropdownMenuItem className="justify-center px-4 py-2.5 text-sm font-medium text-accent focus:bg-accent/10">
              View all alerts
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2.5 rounded-lg border border-border bg-card/50 p-1 pr-2 transition-colors hover:bg-muted sm:p-1.5 sm:pr-3">
              <Avatar className="h-7 w-7">
                <AvatarFallback className="bg-accent/15 text-xs font-semibold text-accent">
                  RO
                </AvatarFallback>
              </Avatar>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold leading-tight text-foreground">
                  Ruth Okafor
                </p>
                <p className="text-[10px] text-muted-foreground">
                  Administrator
                </p>
              </div>
              <ChevronDown className="hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-52 rounded-xl border-border bg-popover"
          >
            <DropdownMenuLabel className="px-3 py-2.5">
              <p className="text-sm font-semibold text-foreground">
                Ruth Okafor
              </p>
              <p className="text-xs text-muted-foreground">
                ruth.okafor@securityhub.io
              </p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border" />
            <DropdownMenuItem className="px-3 py-2 text-sm focus:bg-muted/50">
              Profile Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="px-3 py-2 text-sm focus:bg-muted/50">
              Security & Sessions
            </DropdownMenuItem>
            <DropdownMenuItem className="px-3 py-2 text-sm focus:bg-muted/50">
              API Keys
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-border" />
            <DropdownMenuItem className="px-3 py-2 text-sm text-destructive focus:bg-destructive/10">
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
