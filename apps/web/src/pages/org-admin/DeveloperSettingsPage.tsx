import { useState } from 'react';
import { Card, CardContent, Button, Input, Modal } from '@repo/ui';
import { Code, Key, Webhook, Plus, Copy, Trash2, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './DeveloperSettingsPage.module.css';

interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  createdAt: string;
}

interface WebhookData {
  id: string;
  url: string;
  events: string[];
  isActive: boolean;
}

export function DeveloperSettingsPage() {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([
    { id: 'key_1', name: 'Production App', prefix: 'nova_live_8f92', createdAt: '2026-06-01T10:00:00Z' }
  ]);
  const [webhooks, setWebhooks] = useState<WebhookData[]>([
    { id: 'wh_1', url: 'https://api.acme.com/hooks/nova', events: ['record.created', 'record.updated'], isActive: true }
  ]);

  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');
  const [generatedSecret, setGeneratedSecret] = useState<string | null>(null);

  const [isHookModalOpen, setIsHookModalOpen] = useState(false);
  const [newHookUrl, setNewHookUrl] = useState('');

  const handleGenerateKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;

    const secret = `nova_live_${Math.random().toString(36).substr(2, 24)}`;
    setGeneratedSecret(secret);
    
    setApiKeys([...apiKeys, {
      id: `key_${Math.random().toString(36).substr(2, 9)}`,
      name: newKeyName,
      prefix: secret.substring(0, 14),
      createdAt: new Date().toISOString()
    }]);
    
    toast.success('API Key generated');
  };

  const handleAddWebhook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHookUrl.trim()) return;

    setWebhooks([...webhooks, {
      id: `wh_${Math.random().toString(36).substr(2, 9)}`,
      url: newHookUrl,
      events: ['record.created'],
      isActive: true
    }]);

    setNewHookUrl('');
    setIsHookModalOpen(false);
    toast.success('Webhook added');
  };

  const deleteKey = (id: string) => {
    setApiKeys(apiKeys.filter(k => k.id !== id));
    toast.error('API Key revoked');
  };

  const deleteWebhook = (id: string) => {
    setWebhooks(webhooks.filter(w => w.id !== id));
    toast.error('Webhook removed');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Developer Settings</h1>
          <p className={styles.subtitle}>Manage API access and Webhook integrations</p>
        </div>
      </header>

      <div className={styles.section}>
        <Card glass>
          <CardContent style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Key size={20} /> API Keys
              </h3>
              <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => { setNewKeyName(''); setGeneratedSecret(null); setIsKeyModalOpen(true); }}>
                Generate New Key
              </Button>
            </div>
            
            {apiKeys.length === 0 ? (
              <div className={styles.emptyState}>No API Keys generated yet.</div>
            ) : (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Key Prefix</th>
                    <th>Created</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {apiKeys.map(key => (
                    <tr key={key.id}>
                      <td style={{ fontWeight: 500 }}>{key.name}</td>
                      <td style={{ fontFamily: 'monospace' }}>{key.prefix}••••••••••••</td>
                      <td>{new Date(key.createdAt).toLocaleDateString()}</td>
                      <td style={{ textAlign: 'right' }}>
                        <Button variant="secondary" size="sm" style={{ padding: '0.25rem', color: '#ef4444' }} onClick={() => deleteKey(key.id)}>
                          <Trash2 size={16} />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </CardContent>
        </Card>

        <Card glass>
          <CardContent style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Webhook size={20} /> Webhooks
              </h3>
              <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => { setNewHookUrl(''); setIsHookModalOpen(true); }}>
                Add Webhook
              </Button>
            </div>
            
            {webhooks.length === 0 ? (
              <div className={styles.emptyState}>No Webhooks configured yet.</div>
            ) : (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Endpoint URL</th>
                    <th>Events</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {webhooks.map(hook => (
                    <tr key={hook.id}>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>{hook.url}</td>
                      <td>{hook.events.length} subscribed</td>
                      <td>
                        <span style={{ color: hook.isActive ? '#10b981' : '#6b7280', fontSize: '0.75rem', padding: '0.25rem 0.5rem', backgroundColor: hook.isActive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(107, 114, 128, 0.1)', borderRadius: '1rem' }}>
                          {hook.isActive ? 'Active' : 'Disabled'}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <Button variant="secondary" size="sm" style={{ padding: '0.25rem', color: '#ef4444' }} onClick={() => deleteWebhook(hook.id)}>
                          <Trash2 size={16} />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </CardContent>
        </Card>
      </div>

      <Modal 
        isOpen={isKeyModalOpen} 
        onClose={() => setIsKeyModalOpen(false)}
        title="Generate API Key"
        footer={
          !generatedSecret && (
            <>
              <Button variant="secondary" onClick={() => setIsKeyModalOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={handleGenerateKey} disabled={!newKeyName.trim()}>Generate</Button>
            </>
          )
        }
      >
        {generatedSecret ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p style={{ margin: 0, color: '#10b981' }}>API Key generated successfully!</p>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              Please copy this key and store it somewhere safe. For security reasons, <strong>we will not show it to you again</strong>.
            </p>
            <div className={styles.codeBlock} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>{generatedSecret}</span>
              <Button variant="secondary" size="sm" style={{ padding: '0.25rem' }} onClick={() => toast.success('Copied to clipboard!')}>
                <Copy size={16} />
              </Button>
            </div>
            <Button variant="primary" onClick={() => setIsKeyModalOpen(false)} style={{ marginTop: '1rem' }}>Done</Button>
          </div>
        ) : (
          <form onSubmit={handleGenerateKey} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Key Name</label>
              <Input 
                placeholder="e.g. Zapier Integration" 
                value={newKeyName} 
                onChange={(e) => setNewKeyName(e.target.value)} 
                required 
              />
            </div>
          </form>
        )}
      </Modal>

      <Modal 
        isOpen={isHookModalOpen} 
        onClose={() => setIsHookModalOpen(false)}
        title="Add Webhook"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsHookModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleAddWebhook} disabled={!newHookUrl.trim()}>Add</Button>
          </>
        }
      >
        <form onSubmit={handleAddWebhook} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Payload URL</label>
            <Input 
              placeholder="https://your-server.com/webhook" 
              value={newHookUrl} 
              onChange={(e) => setNewHookUrl(e.target.value)} 
              type="url"
              required 
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
