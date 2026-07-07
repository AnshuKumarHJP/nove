import { useState } from 'react';
import { Card, CardHeader, CardContent, Button, Input } from '@repo/ui';
import { Play, Save, Plus, Trash2, Code } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './ApiBuilderPage.module.css';

interface Endpoint {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  entity: string;
  description: string;
}

export function ApiBuilderPage() {
  const [endpoints, setEndpoints] = useState<Endpoint[]>([
    { id: 'ep_1', method: 'GET', path: '/api/v1/employees', entity: 'Employee', description: 'List all employees' },
    { id: 'ep_2', method: 'POST', path: '/api/v1/employees', entity: 'Employee', description: 'Create a new employee' },
    { id: 'ep_3', method: 'GET', path: '/api/v1/departments', entity: 'Department', description: 'List all departments' },
  ]);

  const [activeEndpointId, setActiveEndpointId] = useState<string>(endpoints[0].id);

  const activeEndpoint = endpoints.find(ep => ep.id === activeEndpointId);

  const handleAddEndpoint = () => {
    const newEp: Endpoint = {
      id: `ep_${Math.random()}`,
      method: 'GET',
      path: '/api/v1/new-endpoint',
      entity: 'Employee',
      description: 'Description'
    };
    setEndpoints([...endpoints, newEp]);
    setActiveEndpointId(newEp.id);
    toast.success('Endpoint added');
  };

  const handleUpdate = (updates: Partial<Endpoint>) => {
    setEndpoints(endpoints.map(ep => ep.id === activeEndpointId ? { ...ep, ...updates } : ep));
  };

  const handleDelete = () => {
    if (endpoints.length === 1) return toast.error('Cannot delete the last endpoint');
    const newEndpoints = endpoints.filter(ep => ep.id !== activeEndpointId);
    setEndpoints(newEndpoints);
    setActiveEndpointId(newEndpoints[0].id);
    toast.error('Endpoint deleted');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>API Builder</h1>
          <p className={styles.subtitle}>Design and expose custom REST endpoints</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button variant="secondary" leftIcon={<Play size={16} />} onClick={() => toast.success('Testing endpoint...')}>Test API</Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={() => toast.success('API deployed successfully!')}>Deploy API</Button>
        </div>
      </header>

      <div className={styles.workspace}>
        <div className={styles.sidebar}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', margin: 0 }}>Endpoints</h3>
            <Button variant="secondary" size="sm" onClick={handleAddEndpoint}><Plus size={14} /></Button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {endpoints.map(ep => (
              <div 
                key={ep.id} 
                className={`${styles.endpointItem} ${activeEndpointId === ep.id ? styles.active : ''}`}
                onClick={() => setActiveEndpointId(ep.id)}
              >
                <span className={`${styles.methodBadge} ${styles[`method${ep.method}`]}`}>{ep.method}</span>
                <span className={styles.endpointPath}>{ep.path}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.mainArea}>
          {activeEndpoint ? (
            <Card glass style={{ height: '100%' }}>
              <CardContent style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                
                <div className={styles.section} style={{ borderBottom: 'none' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 className={styles.sectionTitle}>Endpoint Configuration</h2>
                    <Button variant="secondary" size="sm" onClick={handleDelete} style={{ color: '#ef4444' }}><Trash2 size={16} /></Button>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '1rem', marginTop: '1rem' }}>
                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>Method</label>
                      <select 
                        value={activeEndpoint.method} 
                        onChange={e => handleUpdate({ method: e.target.value as any })}
                        style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-base)', backgroundColor: 'var(--color-bg-base)', color: 'var(--color-text-primary)' }}
                      >
                        <option>GET</option>
                        <option>POST</option>
                        <option>PUT</option>
                        <option>DELETE</option>
                      </select>
                    </div>
                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>Route Path</label>
                      <Input value={activeEndpoint.path} onChange={e => handleUpdate({ path: e.target.value })} />
                    </div>
                  </div>

                  <div className={styles.inputGroup} style={{ marginTop: '0.5rem' }}>
                    <label className={styles.inputLabel}>Description</label>
                    <Input value={activeEndpoint.description} onChange={e => handleUpdate({ description: e.target.value })} />
                  </div>
                </div>

                <div className={styles.section} style={{ borderBottom: 'none' }}>
                  <h2 className={styles.sectionTitle}>Data Binding</h2>
                  <div className={styles.inputGroup}>
                    <label className={styles.inputLabel}>Target Entity</label>
                    <select 
                      value={activeEndpoint.entity} 
                      onChange={e => handleUpdate({ entity: e.target.value })}
                      style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-base)', backgroundColor: 'var(--color-bg-base)', color: 'var(--color-text-primary)' }}
                    >
                      <option>Employee</option>
                      <option>Department</option>
                      <option>Invoice</option>
                    </select>
                  </div>
                </div>

                <div className={styles.section} style={{ borderBottom: 'none' }}>
                  <h2 className={styles.sectionTitle}>Access Control</h2>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input type="checkbox" id="authReq" defaultChecked />
                    <label htmlFor="authReq" style={{ fontSize: '0.875rem' }}>Require Authentication (Tenant API Key)</label>
                  </div>
                </div>

              </CardContent>
            </Card>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--color-text-secondary)' }}>
              Select an endpoint to configure
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
