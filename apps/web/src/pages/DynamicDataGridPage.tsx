import { useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Button, Card, CardHeader, Input, Modal } from '@repo/ui';
import { Plus, Search, Filter, MoreHorizontal, Upload, FileUp } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './DynamicDataGridPage.module.css';

export function DynamicDataGridPage() {
  const { entityName } = useParams();

  const columns = ['Name', 'Status', 'Created At'];
  const [data, setData] = useState([
    { id: '1', Name: 'John Doe', Status: 'Active', 'Created At': '2026-07-07' },
    { id: '2', Name: 'Jane Smith', Status: 'Inactive', 'Created At': '2026-07-06' },
    { id: '3', Name: 'Acme Corp', Status: 'Active', 'Created At': '2026-07-05' }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ Name: '', Status: 'Active' });
  const [activeDropdownId, setActiveDropdownId] = useState<string | null>(null);

  const handleOpenCreate = () => {
    setEditingRowId(null);
    setFormData({ Name: '', Status: 'Active' });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (row: any) => {
    setEditingRowId(row.id);
    setFormData({ Name: row.Name, Status: row.Status });
    setIsModalOpen(true);
    setActiveDropdownId(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.Name.trim()) return;

    if (editingRowId) {
      setData(data.map(r => r.id === editingRowId ? { ...r, ...formData } : r));
      toast.success('Record updated');
    } else {
      setData([{ 
        id: Math.random().toString(36).substr(2, 9), 
        Name: formData.Name, 
        Status: formData.Status, 
        'Created At': new Date().toISOString().split('T')[0] 
      }, ...data]);
      toast.success('Record created');
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setData(data.filter(r => r.id !== id));
    toast.success('Record deleted');
    setActiveDropdownId(null);
  };

  const handleImportSubmit = () => {
    setIsImporting(true);
    // Simulate parsing and uploading
    setTimeout(() => {
      const mockImported = [
        { id: `imp_${Math.random()}`, Name: 'Global Logistics', Status: 'Active', 'Created At': new Date().toISOString().split('T')[0] },
        { id: `imp_${Math.random()}`, Name: 'Tech Innovators Inc', Status: 'Active', 'Created At': new Date().toISOString().split('T')[0] },
        { id: `imp_${Math.random()}`, Name: 'Quantum computing', Status: 'Inactive', 'Created At': new Date().toISOString().split('T')[0] },
      ];
      setData([...mockImported, ...data]);
      setIsImporting(false);
      setIsImportModalOpen(false);
      toast.success('Successfully imported 3 records from CSV');
    }, 1500);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>{entityName}</h1>
          <p className={styles.subtitle}>Manage your {entityName} records</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button variant="secondary" leftIcon={<Upload size={18} />} onClick={() => setIsImportModalOpen(true)}>Import CSV</Button>
          <Button variant="primary" leftIcon={<Plus size={18} />} onClick={handleOpenCreate}>Create Record</Button>
        </div>
      </header>

      <Card className={styles.gridCard}>
        <CardHeader style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
          <Input 
            placeholder={`Search ${entityName}...`} 
            icon={<Search size={16} />} 
            style={{ maxWidth: '300px' }} 
          />
          <Button variant="secondary" leftIcon={<Filter size={16} />}>Filter</Button>
        </CardHeader>
        
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                {columns.map(col => <th key={col}>{col}</th>)}
                <th style={{ width: '80px', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.id}>
                  <td>{row.Name}</td>
                  <td>
                    <span style={{ 
                      padding: '0.25rem 0.5rem', 
                      borderRadius: '1rem', 
                      fontSize: '0.75rem', 
                      backgroundColor: row.Status === 'Active' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(156, 163, 175, 0.1)',
                      color: row.Status === 'Active' ? '#22c55e' : 'var(--color-text-secondary)'
                    }}>
                      {row.Status}
                    </span>
                  </td>
                  <td style={{ color: 'var(--color-text-secondary)' }}>{row['Created At']}</td>
                  <td style={{ position: 'relative', textAlign: 'center' }}>
                    <Button 
                      variant="secondary" 
                      style={{ padding: '0.5rem' }} 
                      onClick={() => setActiveDropdownId(activeDropdownId === row.id ? null : row.id)}
                    >
                      <MoreHorizontal size={16} />
                    </Button>
                    {activeDropdownId === row.id && (
                      <div style={{ position: 'absolute', right: '40px', top: '100%', zIndex: 10, backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-base)', borderRadius: 'var(--radius-md)', padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                        <Button variant="secondary" size="sm" style={{ width: '100%', justifyContent: 'flex-start' }} onClick={() => handleOpenEdit(row)}>Edit</Button>
                        <Button variant="secondary" size="sm" style={{ width: '100%', justifyContent: 'flex-start', color: '#ef4444' }} onClick={() => handleDelete(row.id)}>Delete</Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={editingRowId ? `Edit ${entityName} Record` : `Create ${entityName} Record`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleSave}>Save</Button>
          </>
        }
      >
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Name</label>
            <Input 
              value={formData.Name} 
              onChange={(e) => setFormData({ ...formData, Name: e.target.value })} 
              required 
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Status</label>
            <select 
              value={formData.Status} 
              onChange={(e) => setFormData({ ...formData, Status: e.target.value })}
              style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-base)', backgroundColor: 'var(--color-bg-base)', color: 'var(--color-text-primary)' }}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </form>
      </Modal>

      <Modal 
        isOpen={isImportModalOpen} 
        onClose={() => !isImporting && setIsImportModalOpen(false)}
        title={`Import ${entityName} Records`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsImportModalOpen(false)} disabled={isImporting}>Cancel</Button>
            <Button variant="primary" onClick={handleImportSubmit} disabled={isImporting}>
              {isImporting ? 'Importing...' : 'Upload & Import'}
            </Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
            Upload a CSV file containing your {entityName} data. The system will automatically map the columns to your defined fields.
          </p>
          
          <div 
            style={{ 
              border: '2px dashed var(--color-border-base)', 
              borderRadius: 'var(--radius-lg)', 
              padding: '3rem', 
              textAlign: 'center',
              backgroundColor: 'var(--color-bg-base)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
              cursor: 'pointer'
            }}
            onClick={() => fileInputRef.current?.click()}
          >
            <div style={{ padding: '1rem', backgroundColor: 'var(--color-bg-elevated)', borderRadius: '50%', color: 'var(--color-primary-base)' }}>
              <FileUp size={32} />
            </div>
            <div>
              <p style={{ margin: '0 0 0.5rem 0', fontWeight: 500 }}>Click to upload or drag and drop</p>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>CSV, TSV or Excel (max. 10MB)</p>
            </div>
            <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept=".csv,.tsv,.xlsx" />
          </div>
          
          {isImporting && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                <span>Processing data...</span>
                <span>45%</span>
              </div>
              <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--color-bg-base)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ width: '45%', height: '100%', backgroundColor: 'var(--color-primary-base)', transition: 'width 0.3s' }}></div>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}
