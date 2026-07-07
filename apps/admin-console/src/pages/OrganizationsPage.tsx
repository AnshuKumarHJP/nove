import { useState } from 'react';
import { Card, CardHeader, Input, Button, Modal } from '@repo/ui';
import { Search, Filter, MoreHorizontal, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './OrganizationsPage.module.css';
import { mockOrganizations, type Organization } from '../data/DummyData';

export function OrganizationsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isProvisionModalOpen, setIsProvisionModalOpen] = useState(false);
  
  // Provisioning form state
  const [orgName, setOrgName] = useState('');
  const [orgSlug, setOrgSlug] = useState('');
  const [planId, setPlanId] = useState('plan_starter');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Local state for the table (allows adding new orgs visually)
  const [organizations, setOrganizations] = useState<Organization[]>(mockOrganizations);

  const filteredOrgs = organizations.filter(org => 
    org.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    org.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleProvisionOrg = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      const newOrg: Organization = {
        id: `org_${Math.random().toString(36).substr(2, 9)}`,
        name: orgName,
        slug: orgSlug,
        planId,
        status: 'active',
        createdAt: new Date().toISOString(),
        usersCount: 1, // Default owner
      };
      
      setOrganizations([newOrg, ...organizations]);
      setIsSubmitting(false);
      setIsProvisionModalOpen(false);
      
      // Reset form
      setOrgName('');
      setOrgSlug('');
      setPlanId('plan_starter');
    }, 800);
  };

  const getStatusBadge = (status: Organization['status']) => {
    switch(status) {
      case 'active': return <span className={`${styles.badge} ${styles.badgeActive}`}>Active</span>;
      case 'suspended': return <span className={`${styles.badge} ${styles.badgeSuspended}`}>Suspended</span>;
      case 'cancelled': return <span className={`${styles.badge} ${styles.badgeCancelled}`}>Cancelled</span>;
    }
  };

  const getPlanBadge = (planId: string) => {
    const planName = planId.replace('plan_', '');
    return <span className={`${styles.badge} ${styles.planBadge}`}>{planName}</span>;
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Organizations</h1>
          <p className={styles.subtitle}>Manage all tenant organizations on the platform.</p>
        </div>
        <Button variant="primary" onClick={() => setIsProvisionModalOpen(true)}>Provision Org</Button>
      </header>

      <Card className={styles.gridCard} glass>
        <CardHeader style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
          <Input 
            placeholder="Search organizations by name or slug..." 
            icon={<Search size={16} />} 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ maxWidth: '400px' }} 
          />
          <Button variant="secondary" leftIcon={<Filter size={16} />}>Filter</Button>
        </CardHeader>
        
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Organization</th>
                <th>Slug (Domain)</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Users</th>
                <th>Created At</th>
                <th style={{ width: '50px' }}></th>
              </tr>
            </thead>
            <tbody>
              {filteredOrgs.map((org) => (
                <tr key={org.id}>
                  <td>
                    <div className={styles.orgName}>
                      {org.name}
                    </div>
                  </td>
                  <td>
                    <span className={styles.orgSlug}>{org.slug}.novaapps.com</span>
                  </td>
                  <td>{getPlanBadge(org.planId)}</td>
                  <td>{getStatusBadge(org.status)}</td>
                  <td>{org.usersCount}</td>
                  <td style={{ color: 'var(--color-text-secondary)' }}>
                    {new Date(org.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Button variant="secondary" style={{ padding: '0.25rem' }} onClick={() => toast.success(`Opened ${org.slug}.novaapps.com`)}>
                        <ExternalLink size={16} />
                      </Button>
                      <Button variant="secondary" style={{ padding: '0.25rem' }} onClick={() => toast('Actions menu opened')}>
                        <MoreHorizontal size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredOrgs.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-secondary)' }}>
                    No organizations found matching "{searchTerm}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal 
        isOpen={isProvisionModalOpen} 
        onClose={() => setIsProvisionModalOpen(false)}
        title="Provision New Organization"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsProvisionModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleProvisionOrg} disabled={isSubmitting}>
              {isSubmitting ? 'Provisioning...' : 'Create Tenant'}
            </Button>
          </>
        }
      >
        <form id="provisionForm" onSubmit={handleProvisionOrg} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Organization Name</label>
            <Input 
              placeholder="e.g. Acme Corp" 
              value={orgName} 
              onChange={(e) => setOrgName(e.target.value)} 
              required 
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Tenant Slug</label>
            <Input 
              placeholder="e.g. acme" 
              value={orgSlug} 
              onChange={(e) => setOrgSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))} 
              required 
            />
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
              This will be their login domain: <strong>{orgSlug || 'tenant'}.novaapps.com</strong>
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Subscription Plan</label>
            <select 
              value={planId} 
              onChange={(e) => setPlanId(e.target.value)}
              style={{ 
                padding: '0.5rem', 
                borderRadius: 'var(--radius-md)', 
                border: '1px solid var(--color-border-base)',
                backgroundColor: 'var(--color-bg-base)',
                color: 'var(--color-text-primary)'
              }}
            >
              <option value="plan_free">Free ($0/mo)</option>
              <option value="plan_starter">Starter ($19/mo)</option>
              <option value="plan_pro">Pro ($49/mo)</option>
              <option value="plan_team">Team/Agency ($149/mo)</option>
              <option value="plan_enterprise">Enterprise (Custom)</option>
            </select>
          </div>
        </form>
      </Modal>
    </div>
  );
}
