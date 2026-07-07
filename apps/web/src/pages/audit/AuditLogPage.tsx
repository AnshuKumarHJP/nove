import { Card, CardHeader, Input, Button } from '@repo/ui';
import { Search, Filter, Activity, FileText, User, Shield, Box, Download, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './AuditLogPage.module.css';
import { mockAuditLogs } from '../../data/DummyData';

export function AuditLogPage() {

  const getActionIcon = (action: string) => {
    if (action.startsWith('user.')) return <User size={16} />;
    if (action.startsWith('role.')) return <Shield size={16} />;
    if (action.startsWith('module.')) return <Box size={16} />;
    if (action.startsWith('login.')) return <Activity size={16} />;
    return <FileText size={16} />;
  };

  const getActionColor = (action: string) => {
    if (action.includes('failed') || action.includes('deleted')) return '#ef4444';
    if (action.includes('created') || action.includes('enabled')) return '#10b981';
    return 'var(--color-primary)';
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Audit Logs</h1>
          <p className={styles.subtitle}>Immutable record of all system events.</p>
        </div>
        <Button variant="secondary" leftIcon={<Download size={18} />} onClick={() => toast.success('Exporting Audit Logs to CSV')}>Export CSV</Button>
      </header>

      <Card className={styles.gridCard} glass>
        <CardHeader style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
          <Input 
            placeholder="Search by action, user, or IP..." 
            icon={<Search size={16} />} 
            style={{ maxWidth: '400px' }} 
          />
          <Button variant="secondary" leftIcon={<Calendar size={16} />} onClick={() => toast('Date picker opened')}>Filter by Date</Button>
        </CardHeader>
        
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Action</th>
                <th>User</th>
                <th>Target Entity</th>
                <th>IP Address</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {mockAuditLogs.map((log) => (
                <tr key={log.id}>
                  <td>
                    <div className={styles.actionCell}>
                      <div className={styles.actionIcon} style={{ color: getActionColor(log.action), borderColor: getActionColor(log.action) + '40' }}>
                        {getActionIcon(log.action)}
                      </div>
                      <span style={{ fontWeight: 500 }}>{log.action}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>{log.user}</span>
                      {log.user.includes('Impersonated') && (
                        <Shield size={14} color="#f59e0b" />
                      )}
                    </div>
                  </td>
                  <td>
                    {log.entityType ? (
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span className={styles.secondaryText}>{log.entityType}</span>
                        <span className={styles.codeBlock}>{log.entityId}</span>
                      </div>
                    ) : (
                      <span className={styles.secondaryText}>—</span>
                    )}
                  </td>
                  <td>
                    <span className={styles.ipAddress}>{log.ipAddress}</span>
                  </td>
                  <td style={{ color: 'var(--color-text-secondary)' }}>
                    {new Date(log.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
