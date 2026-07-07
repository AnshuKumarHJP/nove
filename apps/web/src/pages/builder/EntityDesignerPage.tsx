import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardContent, Button, Modal, Input } from '@repo/ui';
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
  const navigate = useNavigate();
  const [entities, setEntities] = useState(mockEntities);
  const [activeEntityId, setActiveEntityId] = useState(mockEntities[0].id);

  const activeEntity = entities.find(e => e.id === activeEntityId) || entities[0];

  // Modals state
  const [isEntityModalOpen, setIsEntityModalOpen] = useState(false);
  const [newEntityName, setNewEntityName] = useState('');

  const [isFieldModalOpen, setIsFieldModalOpen] = useState(false);
  const [editingFieldId, setEditingFieldId] = useState<string | null>(null);
  const [fieldName, setFieldName] = useState('');
  const [fieldType, setFieldType] = useState('text');
  const [fieldRequired, setFieldRequired] = useState(false);

  const handleCreateEntitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntityName.trim()) return;
    const newEntity = {
      id: `entity_${Math.random().toString(36).substr(2, 9)}`,
      name: newEntityName,
      fields: []
    };
    setEntities([...entities, newEntity]);
    setActiveEntityId(newEntity.id);
    setIsEntityModalOpen(false);
    setNewEntityName('');
    toast.success(`Created entity ${newEntityName}`);
  };

  const openAddField = () => {
    setEditingFieldId(null);
    setFieldName('');
    setFieldType('text');
    setFieldRequired(false);
    setIsFieldModalOpen(true);
  };

  const openEditField = (field: any) => {
    setEditingFieldId(field.id);
    setFieldName(field.name);
    setFieldType(field.type);
    setFieldRequired(field.required);
    setIsFieldModalOpen(true);
  };

  const handleFieldSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fieldName.trim()) return;

    setEntities(entities.map(entity => {
      if (entity.id !== activeEntityId) return entity;

      let newFields;
      if (editingFieldId) {
        newFields = entity.fields.map(f => f.id === editingFieldId ? { ...f, name: fieldName, type: fieldType, required: fieldRequired } : f);
      } else {
        newFields = [...entity.fields, { id: `f_${Math.random().toString(36).substr(2, 9)}`, name: fieldName, type: fieldType, required: fieldRequired }];
      }

      return { ...entity, fields: newFields };
    }));

    setIsFieldModalOpen(false);
    toast.success(editingFieldId ? 'Field updated' : 'Field added');
  };

  const handleDeleteField = (fieldId: string) => {
    setEntities(entities.map(entity => {
      if (entity.id !== activeEntityId) return entity;
      return { ...entity, fields: entity.fields.filter(f => f.id !== fieldId) };
    }));
    toast.success('Field deleted');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Entity Designer</h1>
          <p className={styles.subtitle}>Define your data models and relationships</p>
        </div>
        <Button 
          variant="primary" 
          onClick={() => {
            toast.success('Schema deployed to database successfully!');
            navigate(`/m/${activeEntity.name.toLowerCase()}`);
          }}
        >
          Deploy Schema
        </Button>
      </header>

      <div className={styles.workspace}>
        {/* Sidebar */}
        <div className={styles.sidebar}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <h3 style={{ margin: 0, fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)' }}>Entities</h3>
            <Button variant="secondary" size="sm" onClick={() => setIsEntityModalOpen(true)}><Plus size={14} /></Button>
          </div>
          
          <Card glass style={{ height: '100%', overflowY: 'auto' }}>
            <ul className={styles.entityList}>
              {entities.map(entity => (
                <li 
                  key={entity.id} 
                  className={`${styles.entityItem} ${activeEntityId === entity.id ? styles.active : ''}`}
                  onClick={() => setActiveEntityId(entity.id)}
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
              <Button variant="secondary" leftIcon={<Plus size={16} />} onClick={openAddField}>Add Field</Button>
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
                      <Button variant="secondary" size="sm" style={{ padding: '0.25rem' }} onClick={() => openEditField(field)}><Settings2 size={14} /></Button>
                      <Button variant="secondary" size="sm" style={{ padding: '0.25rem', color: '#ef4444' }} onClick={() => handleDeleteField(field.id)}><Trash2 size={14} /></Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Modal 
        isOpen={isEntityModalOpen} 
        onClose={() => setIsEntityModalOpen(false)}
        title="Create New Entity"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsEntityModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleCreateEntitySubmit} disabled={!newEntityName.trim()}>Create</Button>
          </>
        }
      >
        <form onSubmit={handleCreateEntitySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Entity Name</label>
            <Input 
              placeholder="e.g. Invoice" 
              value={newEntityName} 
              onChange={(e) => setNewEntityName(e.target.value)} 
              required 
            />
          </div>
        </form>
      </Modal>

      <Modal 
        isOpen={isFieldModalOpen} 
        onClose={() => setIsFieldModalOpen(false)}
        title={editingFieldId ? "Edit Field" : "Add Field"}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsFieldModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleFieldSubmit} disabled={!fieldName.trim()}>Save Field</Button>
          </>
        }
      >
        <form onSubmit={handleFieldSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Field Name</label>
            <Input 
              placeholder="e.g. amount" 
              value={fieldName} 
              onChange={(e) => setFieldName(e.target.value)} 
              required 
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Field Type</label>
            <select 
              value={fieldType} 
              onChange={(e) => setFieldType(e.target.value)}
              style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-base)', backgroundColor: 'var(--color-bg-base)', color: 'var(--color-text-primary)' }}
            >
              <option value="text">Text</option>
              <option value="number">Number</option>
              <option value="date">Date</option>
              <option value="relation">Relation</option>
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
            <input 
              type="checkbox" 
              id="reqField" 
              checked={fieldRequired} 
              onChange={(e) => setFieldRequired(e.target.checked)} 
            />
            <label htmlFor="reqField" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Required Field</label>
          </div>
        </form>
      </Modal>
    </div>
  );
}
