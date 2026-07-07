import { Card, CardContent, CardHeader, CardTitle, Button } from '@repo/ui';
import { Users, FolderGit2, HardDrive, Zap, ArrowUpRight, ArrowDownRight, Minus, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './DashboardPage.module.css';
import { mockDashboardStats } from '../../data/DummyData';

export function DashboardPage() {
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
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>Overview of your organization's activity</p>
        </div>
        <Button variant="secondary" leftIcon={<Download size={16} />} onClick={() => toast.success('Dashboard report exported to PDF')}>Export Report</Button>
      </header>

      <div className={styles.statsGrid}>
        <Card glass className={styles.statCard}>
          <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={styles.statHeader}>
              <span>Total Users</span>
              <Users size={18} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div className={styles.statValue}>{mockDashboardStats.totalUsers.value}</div>
            <div className={styles.statFooter}>
              <span className={getTrendClass(mockDashboardStats.totalUsers.isPositive, mockDashboardStats.totalUsers.trend)}>
                {getTrendIcon(mockDashboardStats.totalUsers.isPositive, mockDashboardStats.totalUsers.trend)}
                {mockDashboardStats.totalUsers.trend}
              </span>
              <span style={{ color: 'var(--color-text-secondary)' }}>vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card glass className={styles.statCard}>
          <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={styles.statHeader}>
              <span>Active Projects</span>
              <FolderGit2 size={18} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div className={styles.statValue}>{mockDashboardStats.activeProjects.value}</div>
            <div className={styles.statFooter}>
              <span className={getTrendClass(mockDashboardStats.activeProjects.isPositive, mockDashboardStats.activeProjects.trend)}>
                {getTrendIcon(mockDashboardStats.activeProjects.isPositive, mockDashboardStats.activeProjects.trend)}
                {mockDashboardStats.activeProjects.trend}
              </span>
              <span style={{ color: 'var(--color-text-secondary)' }}>vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card glass className={styles.statCard}>
          <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={styles.statHeader}>
              <span>Storage Used</span>
              <HardDrive size={18} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div className={styles.statValue}>{mockDashboardStats.storageUsed.value}</div>
            <div className={styles.statFooter}>
              <span className={getTrendClass(mockDashboardStats.storageUsed.isPositive, mockDashboardStats.storageUsed.trend)}>
                {getTrendIcon(mockDashboardStats.storageUsed.isPositive, mockDashboardStats.storageUsed.trend)}
                {mockDashboardStats.storageUsed.trend}
              </span>
              <span style={{ color: 'var(--color-text-secondary)' }}>vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card glass className={styles.statCard}>
          <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={styles.statHeader}>
              <span>API Calls</span>
              <Zap size={18} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div className={styles.statValue}>{mockDashboardStats.apiCalls.value}</div>
            <div className={styles.statFooter}>
              <span className={getTrendClass(mockDashboardStats.apiCalls.isPositive, mockDashboardStats.apiCalls.trend)}>
                {getTrendIcon(mockDashboardStats.apiCalls.isPositive, mockDashboardStats.apiCalls.trend)}
                {mockDashboardStats.apiCalls.trend}
              </span>
              <span style={{ color: 'var(--color-text-secondary)' }}>vs last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className={styles.activityCard} glass>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '200px', color: 'var(--color-text-secondary)' }}>
            Activity Chart Placeholder
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
