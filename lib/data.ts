export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';
export type AlertStatus = 'active' | 'acknowledged' | 'resolved';
export type CameraStatus = 'online' | 'offline' | 'recording' | 'warning';
export type AccessResult = 'granted' | 'denied';
export type UserRole = 'admin' | 'operator' | 'analyst' | 'viewer';

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  status: AlertStatus;
  source: string;
  location: string;
  timestamp: string;
  confidence: number;
  cameraId?: string;
  acknowledgedBy?: string;
}

export interface Camera {
  id: string;
  name: string;
  location: string;
  zone: string;
  status: CameraStatus;
  resolution: string;
  fps: number;
  storage: number;
  lastMotion: string;
}

export interface AccessEvent {
  id: string;
  person: string;
  credential: string;
  door: string;
  zone: string;
  result: AccessResult;
  method: 'card' | 'biometric' | 'pin' | 'mobile';
  timestamp: string;
  reason?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'suspended' | 'invited';
  lastActive: string;
  zone: string;
  avatar?: string;
}

export interface Report {
  id: string;
  title: string;
  type: 'incident' | 'compliance' | 'audit' | 'summary' | 'threat';
  period: string;
  generated: string;
  status: 'ready' | 'generating' | 'scheduled';
  size: string;
  author: string;
}

export const severityConfig: Record<
  Severity,
  { label: string; color: string; bg: string; border: string; dot: string }
> = {
  critical: {
    label: 'Critical',
    color: 'text-destructive',
    bg: 'bg-destructive/10',
    border: 'border-destructive/30',
    dot: 'bg-destructive',
  },
  high: {
    label: 'High',
    color: 'text-warning',
    bg: 'bg-warning/10',
    border: 'border-warning/30',
    dot: 'bg-warning',
  },
  medium: {
    label: 'Medium',
    color: 'text-info',
    bg: 'bg-info/10',
    border: 'border-info/30',
    dot: 'bg-info',
  },
  low: {
    label: 'Low',
    color: 'text-secondary',
    bg: 'bg-secondary/10',
    border: 'border-secondary/30',
    dot: 'bg-secondary',
  },
  info: {
    label: 'Info',
    color: 'text-muted-foreground',
    bg: 'bg-muted',
    border: 'border-border',
    dot: 'bg-muted-foreground',
  },
};

export const cameraStatusConfig: Record<
  CameraStatus,
  { label: string; color: string; dot: string; bg: string }
> = {
  online: {
    label: 'Online',
    color: 'text-success',
    dot: 'bg-success',
    bg: 'bg-success/10',
  },
  offline: {
    label: 'Offline',
    color: 'text-destructive',
    dot: 'bg-destructive',
    bg: 'bg-destructive/10',
  },
  recording: {
    label: 'Recording',
    color: 'text-accent',
    dot: 'bg-accent',
    bg: 'bg-accent/10',
  },
  warning: {
    label: 'Warning',
    color: 'text-warning',
    dot: 'bg-warning',
    bg: 'bg-warning/10',
  },
};

export const roleConfig: Record<
  UserRole,
  { label: string; color: string; bg: string }
> = {
  admin: { label: 'Administrator', color: 'text-accent', bg: 'bg-accent/10' },
  operator: { label: 'Operator', color: 'text-info', bg: 'bg-info/10' },
  analyst: { label: 'Analyst', color: 'text-success', bg: 'bg-success/10' },
  viewer: { label: 'Viewer', color: 'text-secondary', bg: 'bg-secondary/10' },
};

export const mockAlerts: Alert[] = [
  {
    id: 'ALT-4821',
    title: 'Unauthorized person detected',
    description:
      'AI detected an individual without credentials in the restricted Server Room corridor at 02:14. Subject loitered for 4 minutes before exiting north.',
    severity: 'critical',
    status: 'active',
    source: 'AI Vision Engine',
    location: 'Server Room Corridor B',
    timestamp: '2026-07-29T02:14:00Z',
    confidence: 94,
    cameraId: 'CAM-014',
  },
  {
    id: 'ALT-4820',
    title: 'Tailgating detected at North Entrance',
    description:
      'Two individuals entered through a single credential tap at the North Entrance. Badge belongs to J. Marsh.',
    severity: 'high',
    status: 'active',
    source: 'AI Vision Engine',
    location: 'North Entrance',
    timestamp: '2026-07-29T01:48:00Z',
    confidence: 87,
    cameraId: 'CAM-003',
  },
  {
    id: 'ALT-4819',
    title: 'Camera signal degradation',
    description:
      'Camera CAM-022 reported intermittent signal loss over the past 18 minutes. Possible cable or encoder fault.',
    severity: 'medium',
    status: 'acknowledged',
    source: 'System Monitor',
    location: 'Loading Dock East',
    timestamp: '2026-07-29T01:22:00Z',
    confidence: 100,
    acknowledgedBy: 'R. Okafor',
  },
  {
    id: 'ALT-4818',
    title: 'After-hours access attempt',
    description:
      'PIN code entered 5 times incorrectly at the Executive Floor turnstile. Lockout engaged for 15 minutes.',
    severity: 'high',
    status: 'resolved',
    source: 'Access Controller',
    location: 'Executive Floor — Turnstile 2',
    timestamp: '2026-07-29T00:55:00Z',
    confidence: 100,
  },
  {
    id: 'ALT-4817',
    title: 'Loitering detected',
    description:
      'Person remained in the visitor lobby for 23 minutes without checking in at the reception desk.',
    severity: 'low',
    status: 'resolved',
    source: 'AI Vision Engine',
    location: 'Main Lobby',
    timestamp: '2026-07-28T23:40:00Z',
    confidence: 71,
    cameraId: 'CAM-001',
  },
  {
    id: 'ALT-4816',
    title: 'Perimeter breach — Zone 4',
    description:
      'Fence sensor triggered on the south perimeter. No motion detected by adjacent cameras on review.',
    severity: 'medium',
    status: 'resolved',
    source: 'Perimeter Sensors',
    location: 'South Perimeter — Zone 4',
    timestamp: '2026-07-28T22:10:00Z',
    confidence: 100,
  },
  {
    id: 'ALT-4815',
    title: 'Object left behind',
    description:
      'Unattended bag detected near the South Entrance for over 10 minutes. Cleared by on-site patrol.',
    severity: 'info',
    status: 'resolved',
    source: 'AI Vision Engine',
    location: 'South Entrance',
    timestamp: '2026-07-28T21:02:00Z',
    confidence: 64,
    cameraId: 'CAM-007',
  },
];

export const mockCameras: Camera[] = [
  {
    id: 'CAM-001',
    name: 'Main Lobby',
    location: 'Building A — Ground Floor',
    zone: 'Public',
    status: 'recording',
    resolution: '4K',
    fps: 30,
    storage: 78,
    lastMotion: '2 min ago',
  },
  {
    id: 'CAM-003',
    name: 'North Entrance',
    location: 'Building A — North',
    zone: 'Perimeter',
    status: 'online',
    resolution: '1080p',
    fps: 30,
    storage: 52,
    lastMotion: '14 min ago',
  },
  {
    id: 'CAM-014',
    name: 'Server Room Corridor B',
    location: 'Building C — Level 2',
    zone: 'Restricted',
    status: 'recording',
    resolution: '4K',
    fps: 60,
    storage: 91,
    lastMotion: 'Live',
  },
  {
    id: 'CAM-022',
    name: 'Loading Dock East',
    location: 'Building B — East',
    zone: 'Logistics',
    status: 'warning',
    resolution: '1080p',
    fps: 24,
    storage: 34,
    lastMotion: '18 min ago',
  },
  {
    id: 'CAM-007',
    name: 'South Entrance',
    location: 'Building A — South',
    zone: 'Perimeter',
    status: 'online',
    resolution: '1080p',
    fps: 30,
    storage: 67,
    lastMotion: '5 min ago',
  },
  {
    id: 'CAM-019',
    name: 'Parking Structure L3',
    location: 'Parking — Level 3',
    zone: 'Parking',
    status: 'online',
    resolution: '4K',
    fps: 30,
    storage: 81,
    lastMotion: '1 min ago',
  },
  {
    id: 'CAM-031',
    name: 'Executive Floor',
    location: 'Building A — Floor 14',
    zone: 'Restricted',
    status: 'recording',
    resolution: '4K',
    fps: 30,
    storage: 88,
    lastMotion: 'Live',
  },
  {
    id: 'CAM-040',
    name: 'Rooftop Helipad',
    location: 'Building A — Roof',
    zone: 'Perimeter',
    status: 'offline',
    resolution: '1080p',
    fps: 0,
    storage: 12,
    lastMotion: '3 hr ago',
  },
];

export const mockAccessEvents: AccessEvent[] = [
  {
    id: 'ACS-9921',
    person: 'Jordan Marsh',
    credential: 'EMP-0042',
    door: 'North Entrance',
    zone: 'Perimeter',
    result: 'granted',
    method: 'card',
    timestamp: '2026-07-29T07:42:00Z',
  },
  {
    id: 'ACS-9920',
    person: 'Unknown',
    credential: '—',
    door: 'Executive Floor — Turnstile 2',
    zone: 'Restricted',
    result: 'denied',
    method: 'pin',
    timestamp: '2026-07-29T00:55:00Z',
    reason: '5 incorrect attempts — lockout',
  },
  {
    id: 'ACS-9919',
    person: 'Priya Nair',
    credential: 'EMP-0188',
    door: 'Server Room Corridor B',
    zone: 'Restricted',
    result: 'granted',
    method: 'biometric',
    timestamp: '2026-07-29T06:30:00Z',
  },
  {
    id: 'ACS-9918',
    person: 'Marcus Lee',
    credential: 'EMP-0331',
    door: 'Loading Dock East',
    zone: 'Logistics',
    result: 'granted',
    method: 'mobile',
    timestamp: '2026-07-29T05:15:00Z',
  },
  {
    id: 'ACS-9917',
    person: 'Elena Vasquez',
    credential: 'EMP-0102',
    door: 'Executive Floor — Turnstile 1',
    zone: 'Restricted',
    result: 'granted',
    method: 'card',
    timestamp: '2026-07-28T22:48:00Z',
  },
  {
    id: 'ACS-9916',
    person: 'Contractor — VXR Security',
    credential: 'CON-2207',
    door: 'South Entrance',
    zone: 'Perimeter',
    result: 'denied',
    method: 'card',
    timestamp: '2026-07-28T21:30:00Z',
    reason: 'Expired credential',
  },
  {
    id: 'ACS-9915',
    person: 'Ruth Okafor',
    credential: 'EMP-0009',
    door: 'Server Room Corridor B',
    zone: 'Restricted',
    result: 'granted',
    method: 'biometric',
    timestamp: '2026-07-28T20:12:00Z',
  },
  {
    id: 'ACS-9914',
    person: 'David Kim',
    credential: 'EMP-0561',
    door: 'Parking Structure L3',
    zone: 'Parking',
    result: 'granted',
    method: 'mobile',
    timestamp: '2026-07-28T19:45:00Z',
  },
];

export const mockUsers: User[] = [
  {
    id: 'USR-001',
    name: 'Ruth Okafor',
    email: 'ruth.okafor@securityhub.io',
    role: 'admin',
    status: 'active',
    lastActive: '2 min ago',
    zone: 'All Zones',
  },
  {
    id: 'USR-002',
    name: 'Jordan Marsh',
    email: 'jordan.marsh@securityhub.io',
    role: 'operator',
    status: 'active',
    lastActive: '14 min ago',
    zone: 'Building A',
  },
  {
    id: 'USR-003',
    name: 'Priya Nair',
    email: 'priya.nair@securityhub.io',
    role: 'analyst',
    status: 'active',
    lastActive: '1 hr ago',
    zone: 'Building C',
  },
  {
    id: 'USR-004',
    name: 'Marcus Lee',
    email: 'marcus.lee@securityhub.io',
    role: 'operator',
    status: 'active',
    lastActive: '3 hr ago',
    zone: 'Building B',
  },
  {
    id: 'USR-005',
    name: 'Elena Vasquez',
    email: 'elena.vasquez@securityhub.io',
    role: 'analyst',
    status: 'suspended',
    lastActive: '2 days ago',
    zone: 'Building A',
  },
  {
    id: 'USR-006',
    name: 'David Kim',
    email: 'david.kim@securityhub.io',
    role: 'viewer',
    status: 'active',
    lastActive: '5 hr ago',
    zone: 'Parking',
  },
  {
    id: 'USR-007',
    name: 'Sara Chen',
    email: 'sara.chen@securityhub.io',
    role: 'viewer',
    status: 'invited',
    lastActive: '—',
    zone: 'Building A',
  },
];

export const mockReports: Report[] = [
  {
    id: 'RPT-301',
    title: 'Weekly Threat Summary — Week 30',
    type: 'summary',
    period: 'Jul 21 – Jul 27, 2026',
    generated: '2026-07-28T08:00:00Z',
    status: 'ready',
    size: '2.4 MB',
    author: 'System',
  },
  {
    id: 'RPT-300',
    title: 'Incident Review — ALT-4818 After-hours Access',
    type: 'incident',
    period: 'Jul 29, 2026',
    generated: '2026-07-29T01:10:00Z',
    status: 'ready',
    size: '880 KB',
    author: 'R. Okafor',
  },
  {
    id: 'RPT-299',
    title: 'SOC 2 Access Audit — Q3',
    type: 'compliance',
    period: 'Jul 01 – Jul 28, 2026',
    generated: '2026-07-28T06:00:00Z',
    status: 'ready',
    size: '5.1 MB',
    author: 'System',
  },
  {
    id: 'RPT-298',
    title: 'Camera Uptime & Health Report',
    type: 'audit',
    period: 'Jul 28, 2026',
    generated: '2026-07-29T00:00:00Z',
    status: 'generating',
    size: '—',
    author: 'System',
  },
  {
    id: 'RPT-297',
    title: 'AI Detection Accuracy — July',
    type: 'threat',
    period: 'Jul 01 – Jul 28, 2026',
    generated: '2026-07-28T18:00:00Z',
    status: 'ready',
    size: '1.7 MB',
    author: 'P. Nair',
  },
  {
    id: 'RPT-296',
    title: 'Monthly Compliance Digest',
    type: 'compliance',
    period: 'Jul 2026',
    generated: '—',
    status: 'scheduled',
    size: '—',
    author: 'System',
  },
];

export const threatTrendData = [
  { time: '00:00', critical: 1, high: 3, medium: 5, low: 8 },
  { time: '02:00', critical: 2, high: 2, medium: 4, low: 6 },
  { time: '04:00', critical: 1, high: 4, medium: 6, low: 7 },
  { time: '06:00', critical: 0, high: 2, medium: 3, low: 5 },
  { time: '08:00', critical: 3, high: 5, medium: 7, low: 9 },
  { time: '10:00', critical: 2, high: 6, medium: 8, low: 11 },
  { time: '12:00', critical: 1, high: 4, medium: 5, low: 8 },
  { time: '14:00', critical: 2, high: 3, medium: 6, low: 7 },
  { time: '16:00', critical: 1, high: 5, medium: 4, low: 6 },
  { time: '18:00', critical: 0, high: 2, medium: 3, low: 5 },
  { time: '20:00', critical: 1, high: 3, medium: 4, low: 4 },
  { time: '22:00', critical: 2, high: 4, medium: 5, low: 3 },
];

export const zoneDistributionData = [
  { zone: 'Perimeter', events: 142, fill: 'hsl(var(--chart-2))' },
  { zone: 'Restricted', events: 98, fill: 'hsl(var(--chart-5))' },
  { zone: 'Public', events: 76, fill: 'hsl(var(--chart-3))' },
  { zone: 'Logistics', events: 54, fill: 'hsl(var(--chart-4))' },
  { zone: 'Parking', events: 38, fill: 'hsl(var(--chart-1))' },
];

export const accessFlowData = [
  { hour: '06', granted: 12, denied: 1 },
  { hour: '08', granted: 145, denied: 4 },
  { hour: '10', granted: 88, denied: 2 },
  { hour: '12', granted: 64, denied: 3 },
  { hour: '14', granted: 92, denied: 1 },
  { hour: '16', granted: 110, denied: 5 },
  { hour: '18', granted: 76, denied: 2 },
  { hour: '20', granted: 28, denied: 1 },
];

export const systemHealthData = [
  { metric: 'Cameras', value: 94, target: 100 },
  { metric: 'Sensors', value: 98, target: 100 },
  { metric: 'AI Engine', value: 99, target: 100 },
  { metric: 'Storage', value: 72, target: 100 },
  { metric: 'Network', value: 96, target: 100 },
];

export const navItems = [
  { label: 'Dashboard', href: '/', icon: 'LayoutDashboard' },
  { label: 'Analytics', href: '/analytics', icon: 'BarChart3' },
  { label: 'Cameras', href: '/cameras', icon: 'Cctv' },
  { label: 'Access Control', href: '/access', icon: 'DoorOpen' },
  { label: 'Users', href: '/users', icon: 'Users' },
  { label: 'Reports', href: '/reports', icon: 'FileText' },
  { label: 'AI Alerts', href: '/alerts', icon: 'ShieldAlert' },
] as const;

export function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  const days = Math.floor(hrs / 24);
  return `${days} day${days > 1 ? 's' : ''} ago`;
}
