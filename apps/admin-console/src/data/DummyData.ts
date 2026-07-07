// Types
export interface Organization {
  id: string;
  name: string;
  slug: string;
  planId: string;
  status: 'active' | 'suspended' | 'cancelled';
  createdAt: string;
  usersCount: number;
}

export interface Subscription {
  id: string;
  organizationId: string;
  planName: string;
  status: 'active' | 'past_due' | 'cancelled';
  currentPeriodEnd: string;
  amount: number;
}

// Dummy Data
export const mockOrganizations: Organization[] = [
  { id: 'org_1', name: 'Acme Corp', slug: 'acme', planId: 'plan_pro', status: 'active', createdAt: '2025-10-12T00:00:00Z', usersCount: 48 },
  { id: 'org_2', name: 'Globex Inc', slug: 'globex', planId: 'plan_enterprise', status: 'active', createdAt: '2026-02-15T00:00:00Z', usersCount: 250 },
  { id: 'org_3', name: 'Initech', slug: 'initech', planId: 'plan_starter', status: 'suspended', createdAt: '2026-05-01T00:00:00Z', usersCount: 5 },
  { id: 'org_4', name: 'Stark Industries', slug: 'stark', planId: 'plan_pro', status: 'active', createdAt: '2026-06-20T00:00:00Z', usersCount: 12 },
];

export const mockSubscriptions: Subscription[] = [
  { id: 'sub_1', organizationId: 'org_1', planName: 'Pro', status: 'active', currentPeriodEnd: '2026-08-12T00:00:00Z', amount: 49 },
  { id: 'sub_2', organizationId: 'org_2', planName: 'Enterprise', status: 'active', currentPeriodEnd: '2027-02-15T00:00:00Z', amount: 999 },
  { id: 'sub_3', organizationId: 'org_3', planName: 'Starter', status: 'past_due', currentPeriodEnd: '2026-07-01T00:00:00Z', amount: 19 },
  { id: 'sub_4', organizationId: 'org_4', planName: 'Pro', status: 'active', currentPeriodEnd: '2026-07-20T00:00:00Z', amount: 49 },
];

export const mockPlatformAnalytics = {
  mrr: { value: '$14,250', trend: '+5.2%', isPositive: true },
  activeOrgs: { value: 142, trend: '+12', isPositive: true },
  computeUsage: { value: '84%', trend: '+4%', isPositive: false },
  supportTickets: { value: 24, trend: '-5', isPositive: true }
};
