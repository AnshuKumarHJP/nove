import { useState } from 'react';
import { Card, CardHeader, Input, Button } from '@repo/ui';
import { Search, Filter, CreditCard, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './SubscriptionsPage.module.css';
import { mockSubscriptions, mockOrganizations, type Subscription } from '../data/DummyData';

export function SubscriptionsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredSubscriptions = mockSubscriptions.filter(sub => {
    const orgName = mockOrganizations.find(o => o.id === sub.organizationId)?.name || '';
    return (
      sub.organizationId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      orgName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const getStatusBadge = (status: Subscription['status']) => {
    switch(status) {
      case 'active': return <span className={`${styles.badge} ${styles.badgeActive}`}>Active</span>;
      case 'past_due': return <span className={`${styles.badge} ${styles.badgePastDue}`}>Past Due</span>;
      case 'cancelled': return <span className={`${styles.badge} ${styles.badgeCancelled}`}>Cancelled</span>;
    }
  };

  const getOrgName = (orgId: string) => {
    return mockOrganizations.find(o => o.id === orgId)?.name || orgId;
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Subscriptions & Billing</h1>
          <p className={styles.subtitle}>Monitor platform revenue and active subscription tiers.</p>
        </div>
        <Button variant="secondary" onClick={() => toast.success('Generating Revenue Report...')}>Revenue Report</Button>
      </header>

      <Card className={styles.gridCard} glass>
        <CardHeader style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
          <Input 
            placeholder="Search subscriptions by Org name or ID..." 
            icon={<Search size={16} />} 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ maxWidth: '400px' }} 
          />
          <Button variant="secondary" leftIcon={<Filter size={16} />} onClick={() => toast('Status filter opened')}>Filter by Status</Button>
        </CardHeader>
        
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Subscription ID</th>
                <th>Organization</th>
                <th>Plan</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Current Period End</th>
                <th style={{ width: '50px' }}></th>
              </tr>
            </thead>
            <tbody>
              {filteredSubscriptions.map((sub) => (
                <tr key={sub.id}>
                  <td>
                    <span style={{ fontFamily: 'monospace', color: 'var(--color-text-secondary)' }}>{sub.id}</span>
                  </td>
                  <td style={{ fontWeight: 500 }}>{getOrgName(sub.organizationId)}</td>
                  <td>
                    <span className={`${styles.badge} ${styles.planBadge}`}>{sub.planName}</span>
                  </td>
                  <td className={styles.amount}>${sub.amount.toFixed(2)} / mo</td>
                  <td>{getStatusBadge(sub.status)}</td>
                  <td style={{ color: 'var(--color-text-secondary)' }}>
                    {new Date(sub.currentPeriodEnd).toLocaleDateString()}
                  </td>
                  <td>
                    <Button variant="secondary" style={{ padding: '8px' }} title="View Invoice History" onClick={() => toast('Invoice history opened')}>
                      <CreditCard size={16} />
                    </Button>
                  </td>
                </tr>
              ))}
              {filteredSubscriptions.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-secondary)' }}>
                    No subscriptions found matching "{searchTerm}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
