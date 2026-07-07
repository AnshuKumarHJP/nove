import { useState } from 'react';
import { Button } from '@repo/ui';
import { MessageSquare, CreditCard, Mail, Database, Box } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './IntegrationsPage.module.css';

export function IntegrationsPage() {
  const [plugins, setPlugins] = useState([
    { id: 'stripe', name: 'Stripe', category: 'Payments', icon: <CreditCard size={24} />, color: '#6366f1', description: 'Accept payments, send payouts, and manage your business online.', connected: true },
    { id: 'slack', name: 'Slack', category: 'Communication', icon: <MessageSquare size={24} />, color: '#ec4899', description: 'Send notifications directly to your team channels.', connected: false },
    { id: 'sendgrid', name: 'SendGrid', category: 'Email', icon: <Mail size={24} />, color: '#3b82f6', description: 'Reliable transactional email delivery and routing.', connected: false },
    { id: 'postgres', name: 'External Postgres', category: 'Database', icon: <Database size={24} />, color: '#10b981', description: 'Sync your application data securely with external databases.', connected: false },
    { id: 'zapier', name: 'Zapier', category: 'Automation', icon: <Box size={24} />, color: '#f59e0b', description: 'Connect your apps and automate workflows without code.', connected: false },
  ]);

  const toggleConnection = (id: string) => {
    setPlugins(plugins.map(p => {
      if (p.id === id) {
        if (!p.connected) {
          toast.success(`${p.name} connected successfully!`);
        } else {
          toast.success(`${p.name} disconnected.`);
        }
        return { ...p, connected: !p.connected };
      }
      return p;
    }));
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Integration Marketplace</h1>
          <p className={styles.subtitle}>Connect third-party services and extend your platform</p>
        </div>
      </header>

      <div className={styles.grid}>
        {plugins.map(plugin => (
          <div key={plugin.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper} style={{ backgroundColor: plugin.color }}>
                {plugin.icon}
              </div>
              <div className={styles.info}>
                <h3 className={styles.name}>{plugin.name}</h3>
                <span className={styles.category}>{plugin.category}</span>
              </div>
            </div>
            <p className={styles.description}>{plugin.description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              {plugin.connected ? (
                <span className={styles.statusBadge}>Connected</span>
              ) : (
                <span></span>
              )}
              <Button 
                variant={plugin.connected ? 'secondary' : 'primary'}
                onClick={() => toggleConnection(plugin.id)}
              >
                {plugin.connected ? 'Configure' : 'Install'}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
