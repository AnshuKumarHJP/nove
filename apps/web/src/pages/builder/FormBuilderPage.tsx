import { Card, CardHeader, CardContent, Button, Input } from '@repo/ui';
import { Type, CheckSquare, Calendar, ChevronDown, Save, Play } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './FormBuilderPage.module.css';

export function FormBuilderPage() {
  const components = [
    { id: 'text', label: 'Short Text', icon: <Type size={16} /> },
    { id: 'longtext', label: 'Long Text', icon: <Type size={16} /> },
    { id: 'checkbox', label: 'Checkbox', icon: <CheckSquare size={16} /> },
    { id: 'dropdown', label: 'Dropdown', icon: <ChevronDown size={16} /> },
    { id: 'date', label: 'Date Picker', icon: <Calendar size={16} /> },
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Form Builder</h1>
          <p className={styles.subtitle}>Design data entry forms via drag-and-drop</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button variant="secondary" leftIcon={<Play size={16} />} onClick={() => toast.success('Preview mode activated')}>Preview</Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={() => toast.success('Form saved successfully!')}>Save Form</Button>
        </div>
      </header>

      <div className={styles.workspace}>
        {/* Components Palette */}
        <div className={styles.sidebar}>
          <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>Components</h3>
          <Card glass style={{ height: '100%', overflowY: 'auto' }}>
            <CardContent style={{ padding: '1rem' }}>
              {components.map(comp => (
                <div key={comp.id} className={styles.componentItem} onClick={() => toast.success(`Added ${comp.label} to form`)}>
                  {comp.icon}
                  <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{comp.label}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Canvas */}
        <div className={styles.canvas}>
          <div className={styles.formPreview}>
            <Card style={{ backgroundColor: 'var(--color-bg-base)' }}>
              <CardHeader>
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Employee Onboarding Form</h2>
              </CardHeader>
              <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>First Name</label>
                  <Input placeholder="Enter first name" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Department</label>
                  <select style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-base)', backgroundColor: 'var(--color-bg-elevated)', color: 'var(--color-text-primary)' }}>
                    <option>Engineering</option>
                    <option>Marketing</option>
                  </select>
                </div>
                <div className={styles.dropzone}>
                  + Drag components here
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Properties Panel */}
        <div className={styles.sidebar}>
          <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>Properties</h3>
          <Card glass style={{ height: '100%' }}>
            <CardContent style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Field Label</label>
                <Input value="First Name" onChange={() => {}} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Placeholder</label>
                <Input value="Enter first name" onChange={() => {}} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                <input type="checkbox" id="req" defaultChecked />
                <label htmlFor="req" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Required field</label>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
