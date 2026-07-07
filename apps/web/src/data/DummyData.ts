// Types
export interface OrganizationUser {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  status: 'active' | 'invited' | 'disabled';
  roles: string[];
  createdAt: string;
}

export interface Module {
  id: string;
  code: string;
  name: string;
  description: string;
  isCore: boolean;
  isEnabled: boolean;
}

export interface Role {
  id: string;
  name: string;
  isSystemRole: boolean;
  userCount: number;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  entityType?: string;
  entityId?: string;
  ipAddress: string;
  createdAt: string;
}

// Dummy Data
export const mockUsers: OrganizationUser[] = [
  { id: '1', email: 'alice@acme.com', fullName: 'Alice Johnson', status: 'active', roles: ['Admin', 'Manager'], createdAt: '2026-01-15T08:30:00Z', avatarUrl: 'https://i.pravatar.cc/150?u=alice' },
  { id: '2', email: 'bob@acme.com', fullName: 'Bob Smith', status: 'active', roles: ['Manager'], createdAt: '2026-02-10T11:20:00Z', avatarUrl: 'https://i.pravatar.cc/150?u=bob' },
  { id: '3', email: 'charlie@acme.com', fullName: 'Charlie Davis', status: 'invited', roles: ['Employee'], createdAt: '2026-07-01T09:00:00Z' },
  { id: '4', email: 'diana@acme.com', fullName: 'Diana Prince', status: 'disabled', roles: ['Employee'], createdAt: '2025-11-20T14:45:00Z', avatarUrl: 'https://i.pravatar.cc/150?u=diana' },
];

export const mockModules: Module[] = [
  { id: 'm1', code: 'hrms', name: 'HR Management', description: 'Employee directories, leave tracking, and payroll integration.', isCore: false, isEnabled: true },
  { id: 'm2', code: 'crm', name: 'Customer Relations', description: 'Manage leads, pipeline, and customer interactions.', isCore: false, isEnabled: false },
  { id: 'm3', code: 'inventory', name: 'Inventory Sync', description: 'Track stock levels, warehouse locations, and orders.', isCore: false, isEnabled: false },
  { id: 'm4', code: 'core-auth', name: 'Authentication & SSO', description: 'Identity management and Single Sign-On connections.', isCore: true, isEnabled: true },
];

export const mockRoles: Role[] = [
  { id: 'r1', name: 'Admin', isSystemRole: true, userCount: 1 },
  { id: 'r2', name: 'Manager', isSystemRole: false, userCount: 3 },
  { id: 'r3', name: 'Employee', isSystemRole: false, userCount: 45 },
];

export const mockAuditLogs: AuditLog[] = [
  { id: 'log1', action: 'user.created', user: 'Alice Johnson', entityType: 'OrganizationUser', entityId: '3', ipAddress: '192.168.1.105', createdAt: '2026-07-01T09:00:00Z' },
  { id: 'log2', action: 'role.updated', user: 'Alice Johnson', entityType: 'Role', entityId: 'r2', ipAddress: '192.168.1.105', createdAt: '2026-07-02T10:15:00Z' },
  { id: 'log3', action: 'login.failed', user: 'Unknown', ipAddress: '203.0.113.42', createdAt: '2026-07-05T18:22:00Z' },
  { id: 'log4', action: 'module.enabled', user: 'Nova Platform Support (Impersonated)', entityType: 'Module', entityId: 'm1', ipAddress: '10.0.0.1', createdAt: '2026-07-06T14:30:00Z' },
];

export const mockDashboardStats = {
  totalUsers: { value: 48, trend: '+12%', isPositive: true },
  activeProjects: { value: 3, trend: '0%', isPositive: true },
  storageUsed: { value: '14.2 GB', trend: '+1.1 GB', isPositive: false },
  apiCalls: { value: '1.2M', trend: '+24%', isPositive: true }
};
