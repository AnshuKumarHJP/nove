import { useState } from 'react';
import { Card, CardContent, Button } from '@repo/ui';
import { ShieldAlert, Info, CheckCircle2 } from 'lucide-react';
import styles from './ImpersonatePage.module.css';
import { mockOrganizations } from '../data/DummyData';

export function ImpersonatePage() {
  const [orgId, setOrgId] = useState('');
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgId || !reason) return;
    
    setIsSubmitting(true);
    setSuccess(false);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      
      // Reset form after a delay to simulate redirection to tenant dashboard
      setTimeout(() => {
        setOrgId('');
        setReason('');
        setSuccess(false);
      }, 3000);
    }, 1500);
  };
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          <ShieldAlert size={28} />
          Tenant Impersonation
        </h1>
        <p className={styles.subtitle}>
          Securely access a tenant's environment to provide support. All actions taken during an impersonation session are logged and visible to the tenant's administrators.
        </p>
      </header>

      <Card glass>
        <CardContent style={{ padding: '2rem' }}>
          
          <div className={styles.warningBox}>
            <Info size={20} style={{ flexShrink: 0 }} />
            <div>
              <strong>Audit Trail Active:</strong> Your actions will be recorded under your Platform Admin identity with the flag <code>ImpersonatedByPlatformAdminId</code>.
            </div>
          </div>

          {success ? (
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '1rem', 
              padding: '2rem 0',
              color: '#10b981'
            }}>
              <CheckCircle2 size={48} />
              <div style={{ fontSize: '1.25rem', fontWeight: 500 }}>Session Established</div>
              <p style={{ color: 'var(--color-text-secondary)', textAlign: 'center' }}>
                Redirecting to tenant dashboard with impersonated access...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Select Organization</label>
                <select 
                  className={styles.select} 
                  value={orgId}
                  onChange={(e) => setOrgId(e.target.value)}
                  required
                >
                  <option value="" disabled>Select a tenant...</option>
                  {mockOrganizations.map(org => (
                    <option key={org.id} value={org.id}>{org.name} ({org.slug})</option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Reason for Impersonation</label>
                <textarea 
                  className={styles.textarea} 
                  placeholder="Enter the Zendesk ticket ID and brief reason for accessing this tenant data..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                />
              </div>

              <Button 
                className={styles.submitBtn} 
                size="lg" 
                disabled={isSubmitting || !orgId || !reason.trim()}
              >
                {isSubmitting ? 'Establishing Session...' : 'Start Impersonation Session'}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
