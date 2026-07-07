import { useState } from 'react';
import { Card, CardContent, Input, Button } from '@repo/ui';
import { Save, AlertTriangle, Building, Globe } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './SettingsPage.module.css';

export function SettingsPage() {
  const [name, setName] = useState('Acme Corp');
  const [slug, setSlug] = useState('acme');
  const [timezone, setTimezone] = useState('UTC');
  const [locale, setLocale] = useState('en-US');

  const handleSave = () => {
    toast.success('Organization settings saved successfully');
  };

  const handleDelete = () => {
    toast.error('Only the Platform Administrator can delete an organization');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Organization Settings</h1>
          <p className={styles.subtitle}>Manage your tenant configuration and profile</p>
        </div>
        <Button variant="primary" leftIcon={<Save size={16} />} onClick={handleSave}>Save Changes</Button>
      </header>

      <div className={styles.section}>
        <Card glass>
          <CardContent style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Building size={20} /> General Settings
            </h3>
            
            <div className={styles.formGroup}>
              <label className={styles.label}>Organization Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Tenant Slug (URL)</label>
              <Input value={slug} disabled />
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                Slugs cannot be changed after creation. Your domain is <strong>{slug}.novaapps.com</strong>.
              </span>
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Globe size={20} /> Localization
            </h3>
            
            <div className={styles.formGroup}>
              <label className={styles.label}>Default Timezone</label>
              <select className={styles.select} value={timezone} onChange={(e) => setTimezone(e.target.value)}>
                <option value="UTC">UTC</option>
                <option value="America/New_York">America/New_York (EST)</option>
                <option value="Europe/London">Europe/London (GMT)</option>
                <option value="Asia/Tokyo">Asia/Tokyo (JST)</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Default Locale</label>
              <select className={styles.select} value={locale} onChange={(e) => setLocale(e.target.value)}>
                <option value="en-US">English (US)</option>
                <option value="en-GB">English (UK)</option>
                <option value="fr-FR">French (France)</option>
                <option value="es-ES">Spanish (Spain)</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <Card className={styles.dangerZone} glass>
          <CardContent style={{ padding: '2rem' }}>
            <div className={styles.dangerHeader}>
              <AlertTriangle size={20} />
              Danger Zone
            </div>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
              Suspending or deleting this organization will immediately revoke access for all users and delete all associated data.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Button style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderColor: '#ef4444' }} onClick={handleDelete}>
                Request Deletion
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
