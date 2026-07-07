import { useState } from 'react';
import { Card, CardHeader, CardContent, Button } from '@repo/ui';
import { Plus, Database, Settings2, Trash2, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './EntityDesignerPage.module.css';

const mockEntities = [
  {
    id: '1',
    name: 'Employee',
    fields: [
      { id: 'f1', name: 'firstName', type: 'text', required: true },
      { id: 'f2', name: 'lastName', type: 'text', required: true },
      { id: 'f3', name: 'department', type: 'relation', required: false },
      { id: 'f4', name: 'hireDate', type: 'date', required: true },
    ]
  },
  {
    id: '2',
    name: 'Department',
    fields: [
      { id: 'f5', name: 'name', type: 'text', required: true },
      { id: 'f6', name: 'budget', type: 'number', required: false },
    ]
  }
];

export function EntityDesignerPage() {
  const [activeEntity, setActiveEntity] = useState(mockEntities[0]);

  const handleCreateEntity = () => {
    toast.success('Entity Creation Modal opening soon!');
  };

  const handleAddField = () => {
    toast.success('Field configuration drawer opening soon!');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Entity Designer</h1>
          <p className={styles.subtitle}>Define your data models and relationships</p>
        </div>
        <Button variant="primary" onClick={() => toast.success('Schema deployed to database successfully!')}>Deploy Schema</Button>
      </header>

      <div className={styles.workspace}>
        {/* Sidebar */}
        <div className={styles.sidebar}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <h3 style={{ margin: 0, fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)' }}>Entities</h3>
            <Button variant="secondary" size="sm" onClick={handleCreateEntity}><Plus size={14} /></Button>
          </div>
          
          <Card glass style={{ height: '100%', overflowY: 'auto' }}>
            <ul className={styles.entityList}>
              {mockEntities.map(entity => (
                <li 
                  key={entity.id} 
                  className={`${styles.entityItem} ${activeEntity.id === entity.id ? styles.active : ''}`}
                  onClick={() => setActiveEntity(entity)}
                >
                  <Database size={16} />
                  {entity.name}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Main Area */}
        <div className={styles.mainArea}>
          <Card glass style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardHeader style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-border-base)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Database size={24} color="var(--color-primary)" />
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{activeEntity.name}</h2>
              </div>
              <Button variant="secondary" leftIcon={<Plus size={16} />} onClick={handleAddField}>Add Field</Button>
            </CardHeader>
            
            <CardContent style={{ padding: 0, flex: 1, overflowY: 'auto' }}>
              <div className={`${styles.fieldGrid} ${styles.fieldHeader}`}>
                <div>Field Name</div>
                <div>Type</div>
                <div>Validation</div>
                <div style={{ textAlign: 'right' }}>Actions</div>
              </div>
              
              <div style={{ padding: '0.5rem' }}>
                {activeEntity.fields.map(field => (
                  <div key={field.id} className={`${styles.fieldGrid} ${styles.fieldRow}`}>
                    <div style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>{field.name}</div>
                    <div><span className={styles.typeBadge}>{field.type}</span></div>
                    <div>
                      {field.required ? (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#10b981', fontSize: '0.75rem' }}>
                          <CheckCircle2 size={12} /> Required
                        </span>
                      ) : (
                        <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.75rem' }}>Optional</span>
                      )}
                    </div>
                    <div style={{ textAlign: 'right', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                      <Button variant="secondary" size="sm" style={{ padding: '0.25rem' }} onClick={() => toast.success('Edit field settings')}><Settings2 size={14} /></Button>
                      <Button variant="secondary" size="sm" style={{ padding: '0.25rem', color: '#ef4444' }} onClick={() => toast.error('Field deleted')}><Trash2 size={14} /></Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
