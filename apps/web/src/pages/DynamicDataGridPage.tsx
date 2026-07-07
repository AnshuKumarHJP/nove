import { useParams } from 'react-router-dom';
import { Button, Card, CardHeader, Input } from '@repo/ui';
import { Plus, Search, Filter } from 'lucide-react';
import styles from './DynamicDataGridPage.module.css';

export function DynamicDataGridPage() {
  const { entityName } = useParams();

  // Mock data for display purposes
  const columns = ['Name', 'Status', 'Created At'];
  const data = [
    ['John Doe', 'Active', '2026-07-07'],
    ['Jane Smith', 'Inactive', '2026-07-06'],
    ['Acme Corp', 'Active', '2026-07-05']
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>{entityName}</h1>
          <p className={styles.subtitle}>Manage your {entityName} records</p>
        </div>
        <Button leftIcon={<Plus size={18} />}>Create Record</Button>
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
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => <td key={j}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
