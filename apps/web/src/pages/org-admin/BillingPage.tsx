import { useState } from 'react';
import { Card, CardContent, Button } from '@repo/ui';
import { CreditCard, Check, Zap, Database, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './BillingPage.module.css';

export function BillingPage() {
  const [activePlan, setActivePlan] = useState('pro');

  const handleUpgrade = (plan: string) => {
    setActivePlan(plan);
    toast.success(`Successfully upgraded to the ${plan.charAt(0).toUpperCase() + plan.slice(1)} plan!`);
  };

  const getUsageColor = (percentage: number) => {
    if (percentage > 90) return '#ef4444'; // Red
    if (percentage > 75) return '#f59e0b'; // Yellow
    return 'var(--color-primary-base)';
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Subscription & Billing</h1>
          <p className={styles.subtitle}>Manage your workspace plan and usage</p>
        </div>
        <Button variant="secondary" leftIcon={<Download size={16} />} onClick={() => toast.success('Invoices downloaded')}>Download Invoices</Button>
      </header>

      <div className={styles.section}>
        <Card glass>
          <CardContent style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CreditCard size={20} /> Current Usage (Billing Cycle: July 2026)
            </h3>
            
            <div className={styles.usageGrid}>
              <div className={styles.usageItem}>
                <div className={styles.usageHeader}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Zap size={14} /> API Calls</span>
                  <span>850k / 1M</span>
                </div>
                <div className={styles.progressBarContainer}>
                  <div className={styles.progressBar} style={{ width: '85%', backgroundColor: getUsageColor(85) }} />
                </div>
              </div>
              
              <div className={styles.usageItem}>
                <div className={styles.usageHeader}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Database size={14} /> Storage</span>
                  <span>42GB / 100GB</span>
                </div>
                <div className={styles.progressBarContainer}>
                  <div className={styles.progressBar} style={{ width: '42%', backgroundColor: getUsageColor(42) }} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div>
          <h3 style={{ marginBottom: '1.5rem' }}>Available Plans</h3>
          <div className={styles.planGrid}>
            <div className={`${styles.planCard} ${activePlan === 'starter' ? styles.active : ''}`}>
              {activePlan === 'starter' && <div className={styles.currentBadge}>Current Plan</div>}
              <div>
                <h4 className={styles.planName}>Starter</h4>
                <p className={styles.planPrice}>$49<span className={styles.planInterval}>/mo</span></p>
              </div>
              <ul className={styles.planFeatures}>
                <li className={styles.featureItem}><Check size={16} color="#10b981" /> 100k API Calls/mo</li>
                <li className={styles.featureItem}><Check size={16} color="#10b981" /> 10GB Storage</li>
                <li className={styles.featureItem}><Check size={16} color="#10b981" /> Up to 5 Users</li>
              </ul>
              <div style={{ marginTop: 'auto' }}>
                <Button fullWidth variant={activePlan === 'starter' ? 'secondary' : 'primary'} disabled={activePlan === 'starter'} onClick={() => handleUpgrade('starter')}>
                  {activePlan === 'starter' ? 'Active' : 'Downgrade'}
                </Button>
              </div>
            </div>

            <div className={`${styles.planCard} ${activePlan === 'pro' ? styles.active : ''}`}>
              {activePlan === 'pro' && <div className={styles.currentBadge}>Current Plan</div>}
              <div>
                <h4 className={styles.planName}>Professional</h4>
                <p className={styles.planPrice}>$199<span className={styles.planInterval}>/mo</span></p>
              </div>
              <ul className={styles.planFeatures}>
                <li className={styles.featureItem}><Check size={16} color="#10b981" /> 1M API Calls/mo</li>
                <li className={styles.featureItem}><Check size={16} color="#10b981" /> 100GB Storage</li>
                <li className={styles.featureItem}><Check size={16} color="#10b981" /> Up to 25 Users</li>
                <li className={styles.featureItem}><Check size={16} color="#10b981" /> Custom Branding</li>
              </ul>
              <div style={{ marginTop: 'auto' }}>
                <Button fullWidth variant={activePlan === 'pro' ? 'secondary' : 'primary'} disabled={activePlan === 'pro'} onClick={() => handleUpgrade('pro')}>
                  {activePlan === 'pro' ? 'Active' : 'Upgrade to Pro'}
                </Button>
              </div>
            </div>

            <div className={`${styles.planCard} ${activePlan === 'enterprise' ? styles.active : ''}`}>
              {activePlan === 'enterprise' && <div className={styles.currentBadge}>Current Plan</div>}
              <div>
                <h4 className={styles.planName}>Enterprise</h4>
                <p className={styles.planPrice}>$899<span className={styles.planInterval}>/mo</span></p>
              </div>
              <ul className={styles.planFeatures}>
                <li className={styles.featureItem}><Check size={16} color="#10b981" /> Unlimited API Calls</li>
                <li className={styles.featureItem}><Check size={16} color="#10b981" /> 1TB Storage</li>
                <li className={styles.featureItem}><Check size={16} color="#10b981" /> Unlimited Users</li>
                <li className={styles.featureItem}><Check size={16} color="#10b981" /> Custom Branding</li>
                <li className={styles.featureItem}><Check size={16} color="#10b981" /> Dedicated Support</li>
              </ul>
              <div style={{ marginTop: 'auto' }}>
                <Button fullWidth variant={activePlan === 'enterprise' ? 'secondary' : 'primary'} disabled={activePlan === 'enterprise'} onClick={() => handleUpgrade('enterprise')}>
                  {activePlan === 'enterprise' ? 'Active' : 'Upgrade to Enterprise'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
