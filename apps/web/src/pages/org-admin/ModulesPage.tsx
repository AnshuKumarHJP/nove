import { useState } from 'react';
import { Card, CardContent } from '@repo/ui';
import { Box, Layers, ShieldCheck, ShoppingCart, Settings } from 'lucide-react';
import styles from './ModulesPage.module.css';
import { mockModules, type Module } from '../../data/DummyData';

export function ModulesPage() {
  const [modules, setModules] = useState<Module[]>(mockModules);

  const toggleModule = (id: string) => {
    setModules(modules.map(m => {
      if (m.id === id && !m.isCore) {
        return { ...m, isEnabled: !m.isEnabled };
      }
      return m;
    }));
  };

  const getIcon = (code: string) => {
    switch(code) {
      case 'hrms': return <Layers size={20} />;
      case 'crm': return <Box size={20} />;
      case 'inventory': return <ShoppingCart size={20} />;
      case 'core-auth': return <ShieldCheck size={20} />;
      default: return <Settings size={20} />;
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Accelerator Packs</h1>
          <p className={styles.subtitle}>Enable or disable modules for your organization</p>
        </div>
      </header>

      <div className={styles.grid}>
        {modules.map(module => (
          <Card key={module.id} glass className={styles.moduleCard}>
            <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
              
              <div className={styles.moduleHeader}>
                <div className={styles.iconWrapper}>
                  {getIcon(module.code)}
                </div>
                <label className={styles.switch}>
                  <input 
                    type="checkbox" 
                    checked={module.isEnabled} 
                    onChange={() => toggleModule(module.id)}
                    disabled={module.isCore}
                  />
                  <span className={styles.slider}></span>
                </label>
              </div>
              
              <div className={styles.moduleTitle}>{module.name}</div>
              <div className={styles.moduleDescription}>{module.description}</div>
              
              <div className={styles.moduleFooter}>
                <span className={styles.badge}>{module.code}</span>
                {module.isCore && <span className={styles.badge} style={{ color: 'var(--color-primary)', borderColor: 'var(--color-primary)' }}>Core Required</span>}
              </div>

            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
