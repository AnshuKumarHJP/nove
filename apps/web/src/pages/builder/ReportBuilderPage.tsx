import { useState } from 'react';
import { Card, CardHeader, CardContent, Button, Input } from '@repo/ui';
import { BarChart2, PieChart, LineChart, Save, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './ReportBuilderPage.module.css';

export function ReportBuilderPage() {
  const [chartType, setChartType] = useState('bar');
  const [dataSource, setDataSource] = useState('Employee Data');
  const [reportTitle, setReportTitle] = useState('Headcount by Department');

  const chartTypes = [
    { id: 'bar', label: 'Bar Chart', icon: <BarChart2 size={16} /> },
    { id: 'pie', label: 'Pie Chart', icon: <PieChart size={16} /> },
    { id: 'line', label: 'Line Chart', icon: <LineChart size={16} /> },
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Report Builder</h1>
          <p className={styles.subtitle}>Configure custom analytics dashboards</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button variant="secondary" onClick={() => toast.success('Report exported to PDF')}><Download size={16} /> Export</Button>
          <Button variant="primary" onClick={() => toast.success('Report dashboard saved')}><Save size={16} /> Save Dashboard</Button>
        </div>
      </header>

      <div className={styles.workspace}>
        {/* Sidebar */}
        <div className={styles.sidebar}>
          <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>Data Source</h3>
          <select 
            value={dataSource}
            onChange={(e) => setDataSource(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-base)', backgroundColor: 'var(--color-bg-elevated)', color: 'var(--color-text-primary)' }}
          >
            <option>Employee Data</option>
            <option>Departments</option>
            <option>Audit Logs</option>
          </select>
          
          <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', margin: '16px 0 8px' }}>Visualizations</h3>
          <Card glass>
            <CardContent style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {chartTypes.map(type => (
                <Button 
                  key={type.id} 
                  variant={chartType === type.id ? "primary" : "secondary"} 
                  style={{ width: '100%', justifyContent: 'flex-start' }}
                  onClick={() => setChartType(type.id)}
                >
                  {type.icon} {type.label}
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Main Canvas */}
        <div className={styles.mainArea}>
          <Card glass style={{ height: '100%' }}>
            <CardHeader style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Input 
                value={reportTitle} 
                onChange={(e) => setReportTitle(e.target.value)} 
                style={{ fontSize: '1.25rem', fontWeight: 'bold', border: 'none', background: 'transparent', padding: 0 }} 
              />
            </CardHeader>
            <CardContent>
              {chartType === 'bar' && (
                <div className={styles.chartPlaceholder}>
                  <div className={styles.bar} style={{ height: '40%' }} title="Engineering: 40"></div>
                  <div className={styles.bar} style={{ height: '70%' }} title="Sales: 70"></div>
                  <div className={styles.bar} style={{ height: '20%' }} title="HR: 20"></div>
                  <div className={styles.bar} style={{ height: '90%' }} title="Marketing: 90"></div>
                  <div className={styles.bar} style={{ height: '50%' }} title="Support: 50"></div>
                </div>
              )}
              
              {chartType === 'pie' && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '300px', marginTop: '1rem' }}>
                  <div className={styles.pieChart}></div>
                </div>
              )}

              {chartType === 'line' && (
                <div className={styles.lineChart}>
                  {/* Mock line chart points */}
                  <div className={styles.linePoint} style={{ bottom: '40%' }}>
                    <div className={styles.lineSegment} style={{ width: '120px', transform: 'rotate(-25deg)' }} />
                  </div>
                  <div className={styles.linePoint} style={{ bottom: '70%' }}>
                    <div className={styles.lineSegment} style={{ width: '150px', transform: 'rotate(35deg)' }} />
                  </div>
                  <div className={styles.linePoint} style={{ bottom: '20%' }}>
                    <div className={styles.lineSegment} style={{ width: '130px', transform: 'rotate(-45deg)' }} />
                  </div>
                  <div className={styles.linePoint} style={{ bottom: '90%' }}>
                    <div className={styles.lineSegment} style={{ width: '140px', transform: 'rotate(25deg)' }} />
                  </div>
                  <div className={styles.linePoint} style={{ bottom: '50%' }}></div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '1rem', color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                <span>Engineering</span>
                <span>Sales</span>
                <span>HR</span>
                <span>Marketing</span>
                <span>Support</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
