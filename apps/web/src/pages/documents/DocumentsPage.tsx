import { useState } from 'react';
import { Card, CardHeader, CardContent, Button, Input } from '@repo/ui';
import { Folder, FileText, Image as ImageIcon, Upload, Search, MoreVertical, File } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './DocumentsPage.module.css';

export function DocumentsPage() {
  const [activeFolder, setActiveFolder] = useState('all');

  const files = [
    { id: 1, name: 'Employee_Handbook_2026.pdf', size: '2.4 MB', type: 'pdf', folder: 'hr' },
    { id: 2, name: 'Q3_Financial_Report.xlsx', size: '1.1 MB', type: 'excel', folder: 'finance' },
    { id: 3, name: 'Company_Logo_HighRes.png', size: '4.5 MB', type: 'image', folder: 'assets' },
    { id: 4, name: 'Client_Contract_Template.docx', size: '845 KB', type: 'word', folder: 'legal' },
    { id: 5, name: 'Onboarding_Checklist.pdf', size: '1.2 MB', type: 'pdf', folder: 'hr' },
  ];

  const filteredFiles = activeFolder === 'all' ? files : files.filter(f => f.folder === activeFolder);

  const getFileIcon = (type: string) => {
    switch(type) {
      case 'pdf': return <FileText size={32} />;
      case 'image': return <ImageIcon size={32} />;
      default: return <File size={32} />;
    }
  };

  const getFileColor = (type: string) => {
    switch(type) {
      case 'pdf': return '#ef4444'; // Red
      case 'excel': return '#10b981'; // Green
      case 'word': return '#3b82f6'; // Blue
      case 'image': return '#f59e0b'; // Yellow
      default: return '#6b7280'; // Gray
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Storage Manager</h1>
          <p className={styles.subtitle}>Manage organization documents and assets</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button variant="primary" leftIcon={<Upload size={16} />} onClick={() => toast.success('Upload dialog opened')}>Upload File</Button>
        </div>
      </header>

      <div className={styles.workspace}>
        <div className={styles.sidebar}>
          <div className={`${styles.folderItem} ${activeFolder === 'all' ? styles.active : ''}`} onClick={() => setActiveFolder('all')}>
            <Folder size={18} /> All Files
          </div>
          <div className={`${styles.folderItem} ${activeFolder === 'hr' ? styles.active : ''}`} onClick={() => setActiveFolder('hr')}>
            <Folder size={18} /> Human Resources
          </div>
          <div className={`${styles.folderItem} ${activeFolder === 'finance' ? styles.active : ''}`} onClick={() => setActiveFolder('finance')}>
            <Folder size={18} /> Finance
          </div>
          <div className={`${styles.folderItem} ${activeFolder === 'assets' ? styles.active : ''}`} onClick={() => setActiveFolder('assets')}>
            <Folder size={18} /> Brand Assets
          </div>
          <div className={`${styles.folderItem} ${activeFolder === 'legal' ? styles.active : ''}`} onClick={() => setActiveFolder('legal')}>
            <Folder size={18} /> Legal
          </div>
        </div>

        <div className={styles.mainArea}>
          <Card glass style={{ height: '100%' }}>
            <CardHeader style={{ borderBottom: '1px solid var(--color-border-base)', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between' }}>
              <h3 style={{ margin: 0 }}>{activeFolder === 'all' ? 'All Files' : activeFolder.toUpperCase()}</h3>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: '10px', top: '10px', color: 'var(--color-text-secondary)' }} />
                <Input placeholder="Search files..." style={{ paddingLeft: '2rem', width: '250px' }} />
              </div>
            </CardHeader>
            <CardContent style={{ padding: '1.5rem' }}>
              <div className={styles.fileGrid}>
                {filteredFiles.map(file => (
                  <div key={file.id} className={styles.fileCard} onClick={() => toast.success(`Opening ${file.name}`)}>
                    <div className={styles.fileIcon} style={{ backgroundColor: getFileColor(file.type) }}>
                      {getFileIcon(file.type)}
                    </div>
                    <div className={styles.fileInfo}>
                      <p className={styles.fileName} title={file.name}>{file.name}</p>
                      <p className={styles.fileMeta}>{file.size}</p>
                    </div>
                    <div style={{ position: 'absolute', top: '8px', right: '8px', color: 'var(--color-text-secondary)' }} onClick={(e) => { e.stopPropagation(); toast.success('Options menu'); }}>
                      <MoreVertical size={16} />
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
