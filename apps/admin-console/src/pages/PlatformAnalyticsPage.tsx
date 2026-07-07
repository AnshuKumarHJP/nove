import { Card, CardContent, CardHeader, CardTitle, Button } from '@repo/ui';
import { DollarSign, Building2, Server, LifeBuoy, ArrowUpRight, ArrowDownRight, Minus, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './PlatformAnalyticsPage.module.css';
import { mockPlatformAnalytics } from '../data/DummyData';

export function PlatformAnalyticsPage() {
  const getTrendIcon = (isPositive: boolean, trend: string) => {
    if (trend === '0%') return <Minus size={14} className={styles.trendNeutral} />;
    return isPositive ? <ArrowUpRight size={14} className={styles.trendPositive} /> : <ArrowDownRight size={14} className={styles.trendNegative} />;
  };

  const getTrendClass = (isPositive: boolean, trend: string) => {
    if (trend === '0%') return styles.trendNeutral;
    return isPositive ? styles.trendPositive : styles.trendNegative;
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Platform Analytics</h1>
          <p className={styles.subtitle}>Global metrics across all tenants.</p>
        </div>
        <Button variant="secondary" leftIcon={<Download size={16} />} onClick={() => toast.success('Platform analytics exported to PDF')}>Export Data</Button>
      </header>

      <div className={styles.statsGrid}>
        <Card glass className={styles.statCard}>
          <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={styles.statHeader}>
              <span>Monthly Recurring Revenue</span>
              <DollarSign size={18} style={{ color: '#10b981' }} />
            </div>
            <div className={styles.statValue}>{mockPlatformAnalytics.mrr.value}</div>
            <div className={styles.statFooter}>
              <span className={getTrendClass(mockPlatformAnalytics.mrr.isPositive, mockPlatformAnalytics.mrr.trend)}>
                {getTrendIcon(mockPlatformAnalytics.mrr.isPositive, mockPlatformAnalytics.mrr.trend)}
                {mockPlatformAnalytics.mrr.trend}
              </span>
              <span style={{ color: 'var(--color-text-secondary)' }}>vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card glass className={styles.statCard}>
          <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={styles.statHeader}>
              <span>Active Organizations</span>
              <Building2 size={18} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div className={styles.statValue}>{mockPlatformAnalytics.activeOrgs.value}</div>
            <div className={styles.statFooter}>
              <span className={getTrendClass(mockPlatformAnalytics.activeOrgs.isPositive, mockPlatformAnalytics.activeOrgs.trend)}>
                {getTrendIcon(mockPlatformAnalytics.activeOrgs.isPositive, mockPlatformAnalytics.activeOrgs.trend)}
                {mockPlatformAnalytics.activeOrgs.trend}
              </span>
              <span style={{ color: 'var(--color-text-secondary)' }}>new signups</span>
            </div>
          </CardContent>
        </Card>

        <Card glass className={styles.statCard}>
          <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={styles.statHeader}>
              <span>Compute Usage</span>
              <Server size={18} style={{ color: '#f59e0b' }} />
            </div>
            <div className={styles.statValue}>{mockPlatformAnalytics.computeUsage.value}</div>
            <div className={styles.statFooter}>
              <span className={getTrendClass(mockPlatformAnalytics.computeUsage.isPositive, mockPlatformAnalytics.computeUsage.trend)}>
                {getTrendIcon(mockPlatformAnalytics.computeUsage.isPositive, mockPlatformAnalytics.computeUsage.trend)}
                {mockPlatformAnalytics.computeUsage.trend}
              </span>
              <span style={{ color: 'var(--color-text-secondary)' }}>cluster capacity</span>
            </div>
          </CardContent>
        </Card>

        <Card glass className={styles.statCard}>
          <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={styles.statHeader}>
              <span>Open Support Tickets</span>
              <LifeBuoy size={18} style={{ color: '#ef4444' }} />
            </div>
            <div className={styles.statValue}>{mockPlatformAnalytics.supportTickets.value}</div>
            <div className={styles.statFooter}>
              <span className={getTrendClass(mockPlatformAnalytics.supportTickets.isPositive, mockPlatformAnalytics.supportTickets.trend)}>
                {getTrendIcon(mockPlatformAnalytics.supportTickets.isPositive, mockPlatformAnalytics.supportTickets.trend)}
                {mockPlatformAnalytics.supportTickets.trend}
              </span>
              <span style={{ color: 'var(--color-text-secondary)' }}>vs last week</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className={styles.chartCard} glass>
        <CardHeader>
          <CardTitle>MRR Growth</CardTitle>
        </CardHeader>
        <CardContent>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'var(--color-text-secondary)' }}>
            Growth Chart Placeholder
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
