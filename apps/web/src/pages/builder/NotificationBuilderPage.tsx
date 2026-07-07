import { useState } from 'react';
import { Button, Input } from '@repo/ui';
import { Mail, MessageSquare, Bell, Plus, Send, Save, Variable } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './NotificationBuilderPage.module.css';

interface Template {
  id: string;
  name: string;
  type: 'email' | 'sms' | 'in_app';
  subject?: string;
  body: string;
  triggerEvent: string;
}

export function NotificationBuilderPage() {
  const [templates, setTemplates] = useState<Template[]>([
    { id: 't1', name: 'Welcome Email', type: 'email', subject: 'Welcome to Acme Corp, {{user.firstName}}!', body: 'Hi {{user.firstName}},\n\nWe are thrilled to have you on board. Please log in to complete your profile.\n\nThanks,\nHR Team', triggerEvent: 'user.created' },
    { id: 't2', name: 'Leave Approved', type: 'sms', body: 'Your leave request for {{leave.date}} has been approved by {{manager.name}}.', triggerEvent: 'leave.approved' },
    { id: 't3', name: 'Invoice Overdue', type: 'email', subject: 'Action Required: Invoice {{invoice.number}} is overdue', body: 'Dear {{client.name}},\n\nYour invoice is overdue. Please pay immediately.', triggerEvent: 'invoice.overdue' },
  ]);

  const [activeTemplateId, setActiveTemplateId] = useState(templates[0].id);
  const activeTemplate = templates.find(t => t.id === activeTemplateId);

  const variables = ['{{user.firstName}}', '{{user.lastName}}', '{{user.email}}', '{{company.name}}', '{{date.today}}'];

  const getIcon = (type: string) => {
    switch (type) {
      case 'email': return <Mail size={14} />;
      case 'sms': return <MessageSquare size={14} />;
      case 'in_app': return <Bell size={14} />;
      default: return <Mail size={14} />;
    }
  };

  const handleUpdate = (updates: Partial<Template>) => {
    setTemplates(templates.map(t => t.id === activeTemplateId ? { ...t, ...updates } : t));
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Notification Builder</h1>
          <p className={styles.subtitle}>Design automated email, SMS, and in-app messages</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button variant="secondary" leftIcon={<Send size={16} />} onClick={() => toast.success('Test notification sent!')}>Send Test</Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={() => toast.success('Template saved!')}>Save Template</Button>
        </div>
      </header>

      <div className={styles.workspace}>
        {/* Sidebar */}
        <div className={styles.sidebar}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', margin: 0 }}>Templates</h3>
            <Button variant="secondary" size="sm" onClick={() => toast.success('New template created')}><Plus size={14} /></Button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {templates.map(t => (
              <div 
                key={t.id} 
                className={`${styles.templateItem} ${activeTemplateId === t.id ? styles.active : ''}`}
                onClick={() => setActiveTemplateId(t.id)}
              >
                <span className={styles.templateName}>{t.name}</span>
                <span className={styles.templateType}>{getIcon(t.type)} {t.type.toUpperCase()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Editor */}
        <div className={styles.mainArea}>
          {activeTemplate ? (
            <div className={styles.editorContainer}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Template Name</label>
                <Input value={activeTemplate.name} onChange={e => handleUpdate({ name: e.target.value })} />
              </div>

              {activeTemplate.type === 'email' && (
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Subject Line</label>
                  <Input value={activeTemplate.subject || ''} onChange={e => handleUpdate({ subject: e.target.value })} />
                </div>
              )}

              <div className={styles.inputGroup} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <label className={styles.inputLabel}>Message Body</label>
                <textarea 
                  className={styles.richEditor}
                  value={activeTemplate.body}
                  onChange={e => handleUpdate({ body: e.target.value })}
                  placeholder="Type your message here. Use variables like {{user.name}}."
                />
              </div>
            </div>
          ) : null}
        </div>

        {/* Properties / Variables */}
        <div className={styles.propertiesPanel}>
          <div>
            <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>Settings</h3>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Notification Type</label>
              <select 
                value={activeTemplate?.type} 
                onChange={e => handleUpdate({ type: e.target.value as any })}
                style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-base)', backgroundColor: 'var(--color-bg-base)', color: 'var(--color-text-primary)' }}
              >
                <option value="email">Email</option>
                <option value="sms">SMS</option>
                <option value="in_app">In-App</option>
              </select>
            </div>
            
            <div className={styles.inputGroup} style={{ marginTop: '1rem' }}>
              <label className={styles.inputLabel}>Trigger Event</label>
              <select 
                value={activeTemplate?.triggerEvent} 
                onChange={e => handleUpdate({ triggerEvent: e.target.value })}
                style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-base)', backgroundColor: 'var(--color-bg-base)', color: 'var(--color-text-primary)' }}
              >
                <option value="user.created">User Created</option>
                <option value="leave.approved">Leave Approved</option>
                <option value="invoice.overdue">Invoice Overdue</option>
                <option value="manual">Manual API Trigger</option>
              </select>
            </div>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Variable size={14} /> Available Variables
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>Click to copy or drag into the editor.</p>
            <div>
              {variables.map(v => (
                <span key={v} className={styles.variablePill} onClick={() => toast.success(`Copied ${v}`)}>{v}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
