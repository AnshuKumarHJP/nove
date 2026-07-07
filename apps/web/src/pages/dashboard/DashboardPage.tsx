import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Button } from '@repo/ui';
import { Users, FolderGit2, HardDrive, Zap, ArrowUpRight, ArrowDownRight, Minus, Download, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './DashboardPage.module.css';
import { mockDashboardStats } from '../../data/DummyData';

export function DashboardPage() {
  const [stats, setStats] = useState(mockDashboardStats);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [chartData, setChartData] = useState([
    { label: 'Mon', value: 45 },
    { label: 'Tue', value: 52 },
    { label: 'Wed', value: 38 },
    { label: 'Thu', value: 65 },
    { label: 'Fri', value: 48 },
    { label: 'Sat', value: 25 },
    { label: 'Sun', value: 30 },
  ]);

  const getTrendIcon = (isPositive: boolean, trend: string) => {
    if (trend === '0%') return <Minus size={14} className={styles.trendNeutral} />;
    return isPositive ? <ArrowUpRight size={14} className={styles.trendPositive} /> : <ArrowDownRight size={14} className={styles.trendNegative} />;
  };

  const getTrendClass = (isPositive: boolean, trend: string) => {
    if (trend === '0%') return styles.trendNeutral;
    return isPositive ? styles.trendPositive : styles.trendNegative;
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setStats({
        ...stats,
        totalUsers: { ...stats.totalUsers, value: stats.totalUsers.value + Math.floor(Math.random() * 5) },
        apiCalls: { ...stats.apiCalls, value: `${(parseFloat(stats.apiCalls.value) + 0.1).toFixed(1)}M` }
      });
      setChartData(chartData.map(d => ({ ...d, value: Math.floor(Math.random() * 80) + 10 })));
      setIsRefreshing(false);
      toast.success('Dashboard metrics updated');
    }, 800);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>Overview of your organization's activity</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button variant="secondary" leftIcon={<RefreshCw size={16} className={isRefreshing ? styles.spin : ''} />} onClick={handleRefresh}>
            Refresh
          </Button>
          <Button variant="secondary" leftIcon={<Download size={16} />} onClick={() => toast.success('Dashboard report exported to PDF')}>
            Export Report
          </Button>
        </div>
      </header>

      <div className={styles.statsGrid}>
        <Card glass className={styles.statCard}>
          <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={styles.statHeader}>
              <span>Total Users</span>
              <Users size={18} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div className={styles.statValue}>{stats.totalUsers.value}</div>
            <div className={styles.statFooter}>
              <span className={getTrendClass(stats.totalUsers.isPositive, stats.totalUsers.trend)}>
                {getTrendIcon(stats.totalUsers.isPositive, stats.totalUsers.trend)}
                {stats.totalUsers.trend}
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
            <div className={styles.statValue}>{stats.activeProjects.value}</div>
            <div className={styles.statFooter}>
              <span className={getTrendClass(stats.activeProjects.isPositive, stats.activeProjects.trend)}>
                {getTrendIcon(stats.activeProjects.isPositive, stats.activeProjects.trend)}
                {stats.activeProjects.trend}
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
            <div className={styles.statValue}>{stats.storageUsed.value}</div>
            <div className={styles.statFooter}>
              <span className={getTrendClass(stats.storageUsed.isPositive, stats.storageUsed.trend)}>
                {getTrendIcon(stats.storageUsed.isPositive, stats.storageUsed.trend)}
                {stats.storageUsed.trend}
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
            <div className={styles.statValue}>{stats.apiCalls.value}</div>
            <div className={styles.statFooter}>
              <span className={getTrendClass(stats.apiCalls.isPositive, stats.apiCalls.trend)}>
                {getTrendIcon(stats.apiCalls.isPositive, stats.apiCalls.trend)}
                {stats.apiCalls.trend}
              </span>
              <span style={{ color: 'var(--color-text-secondary)' }}>vs last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className={styles.activityCard} glass>
        <CardHeader>
          <CardTitle>API Traffic (Last 7 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className={styles.chartContainer}>
            {chartData.map((data, index) => (
              <div key={index} className={styles.barWrapper}>
                <div 
                  className={styles.bar} 
                  style={{ height: `${data.value}%`, opacity: data.value / 100 + 0.2 }}
                  title={`${data.value}k calls`}
                />
                <span className={styles.barLabel}>{data.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
