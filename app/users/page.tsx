'use client';

import { motion } from 'framer-motion';
import {
  Users as UsersIcon,
  UserPlus,
  Search,
  MoreHorizontal,
  Mail,
  Shield,
  CheckCircle2,
  Clock,
  Ban,
  MapPin,
} from 'lucide-react';
import { AppShell } from '@/components/app-shell';
import { PageHeader } from '@/components/page-header';
import { MotionSection } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { mockUsers, roleConfig } from '@/lib/data';

const statusConfig: Record<
  string,
  { label: string; color: string; bg: string; icon: typeof CheckCircle2 }
> = {
  active: {
    label: 'Active',
    color: 'text-success',
    bg: 'bg-success/10',
    icon: CheckCircle2,
  },
  suspended: {
    label: 'Suspended',
    color: 'text-destructive',
    bg: 'bg-destructive/10',
    icon: Ban,
  },
  invited: {
    label: 'Invited',
    color: 'text-warning',
    bg: 'bg-warning/10',
    icon: Clock,
  },
};

export default function UsersPage() {
  const activeCount = mockUsers.filter((u) => u.status === 'active').length;
  const suspendedCount = mockUsers.filter((u) => u.status === 'suspended').length;
  const invitedCount = mockUsers.filter((u) => u.status === 'invited').length;

  return (
    <AppShell>
      <PageHeader
        title="Team Management"
        subtitle="Operators, analysts, and access permissions"
        icon={<UsersIcon className="h-5 w-5" />}
        actions={
          <Button
            size="sm"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <UserPlus className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Invite Member</span>
            <span className="sm:hidden">Invite</span>
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          { label: 'Total Members', value: mockUsers.length, icon: UsersIcon, color: 'text-foreground' },
          { label: 'Active', value: activeCount, icon: CheckCircle2, color: 'text-success' },
          { label: 'Suspended', value: suspendedCount, icon: Ban, color: 'text-destructive' },
          { label: 'Pending Invite', value: invitedCount, icon: Mail, color: 'text-warning' },
        ].map((stat, i) => (
          <MotionSection key={stat.label} delay={i * 0.05}>
            <div className="rounded-xl border border-border bg-card p-5">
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

      {/* User table */}
      <MotionSection delay={0.2} className="mt-4">
        <div className="rounded-xl border border-border bg-card">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Team Members
              </h2>
              <p className="text-sm text-muted-foreground">
                {mockUsers.length} members across all zones
              </p>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search members…"
                className="h-9 w-full rounded-lg border border-border bg-card/50 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent/40 focus:outline-none focus:ring-1 focus:ring-accent/30 sm:w-56"
              />
            </div>
          </div>

          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Member
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Role
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Zone
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Status
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Last Active
                  </th>
                  <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockUsers.map((user, i) => {
                  const role = roleConfig[user.role];
                  const status = statusConfig[user.status];
                  const initials = user.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('');
                  return (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + i * 0.04 }}
                      className="border-b border-border transition-colors last:border-0 hover:bg-muted/30"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarFallback
                              className={cn('text-xs font-semibold', role.bg, role.color)}
                            >
                              {initials}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {user.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium',
                            role.bg,
                            role.color
                          )}
                        >
                          <Shield className="h-3 w-3" />
                          {role.label}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {user.zone}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium',
                            status.bg,
                            status.color
                          )}
                        >
                          <status.icon className="h-3 w-3" />
                          {status.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm text-muted-foreground">
                        {user.lastActive}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                              <MoreHorizontal className="h-4 w-4" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="w-44 rounded-lg border-border bg-popover"
                          >
                            <DropdownMenuItem className="px-3 py-2 text-sm focus:bg-muted/50">
                              Edit Role
                            </DropdownMenuItem>
                            <DropdownMenuItem className="px-3 py-2 text-sm focus:bg-muted/50">
                              View Activity
                            </DropdownMenuItem>
                            <DropdownMenuItem className="px-3 py-2 text-sm focus:bg-muted/50">
                              Reset Password
                            </DropdownMenuItem>
                            <DropdownMenuSeparator className="bg-border" />
                            <DropdownMenuItem className="px-3 py-2 text-sm text-destructive focus:bg-destructive/10">
                              {user.status === 'suspended' ? 'Reactivate' : 'Suspend'}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="divide-y divide-border md:hidden">
            {mockUsers.map((user, i) => {
              const role = roleConfig[user.role];
              const status = statusConfig[user.status];
              const initials = user.name
                .split(' ')
                .map((n) => n[0])
                .join('');
              return (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.04 }}
                  className="flex items-center gap-3 p-4"
                >
                  <Avatar className="h-10 w-10 shrink-0">
                    <AvatarFallback
                      className={cn('text-xs font-semibold', role.bg, role.color)}
                    >
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium',
                          role.bg,
                          role.color
                        )}
                      >
                        {role.label}
                      </span>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium',
                          status.bg,
                          status.color
                        )}
                      >
                        {status.label}
                      </span>
                    </div>
                  </div>
                  <button className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </MotionSection>
    </AppShell>
  );
}
