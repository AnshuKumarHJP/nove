import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FormInput, Database, FileBarChart, Settings, Activity, Plus } from 'lucide-react';
import styles from './CommandPalette.module.css';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAction = (path: string) => {
    navigate(path);
    onClose();
    setQuery('');
  };

  const results = [
    {
      group: 'Quick Actions',
      items: [
        { icon: <Plus size={16} />, title: 'Create new Form', subtitle: 'Open Form Builder', path: '/builder/forms' },
        { icon: <Plus size={16} />, title: 'Create new Entity', subtitle: 'Open Entity Designer', path: '/builder/entities' },
      ]
    },
    {
      group: 'Navigation',
      items: [
        { icon: <Activity size={16} />, title: 'Dashboard', subtitle: 'View organization overview', path: '/dashboard' },
        { icon: <Database size={16} />, title: 'Entity Designer', subtitle: 'Manage data models', path: '/builder/entities' },
        { icon: <FormInput size={16} />, title: 'Form Builder', subtitle: 'Create custom forms', path: '/builder/forms' },
        { icon: <FileBarChart size={16} />, title: 'Report Builder', subtitle: 'Create charts and reports', path: '/builder/reports' },
        { icon: <Settings size={16} />, title: 'Settings', subtitle: 'Manage workspace configuration', path: '/org-admin/settings' },
      ]
    }
  ];

  const filteredResults = query
    ? results.map(group => ({
        ...group,
        items: group.items.filter(item => 
          item.title.toLowerCase().includes(query.toLowerCase()) || 
          item.subtitle.toLowerCase().includes(query.toLowerCase())
        )
      })).filter(group => group.items.length > 0)
    : results;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.palette} onClick={e => e.stopPropagation()}>
        <div className={styles.searchHeader}>
          <Search size={20} color="var(--color-text-secondary)" />
          <input 
            autoFocus
            className={styles.searchInput}
            placeholder="Search commands, pages, or entities..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <span className={styles.shortcutHint}>ESC</span>
        </div>

        <div className={styles.resultsList}>
          {filteredResults.length === 0 ? (
            <div className={styles.emptyState}>No results found for "{query}"</div>
          ) : (
            filteredResults.map((group, idx) => (
              <div key={idx}>
                <div className={styles.groupTitle}>{group.group}</div>
                {group.items.map((item, i) => (
                  <div 
                    key={i} 
                    className={styles.resultItem}
                    onClick={() => handleAction(item.path)}
                  >
                    <div className={styles.resultIcon}>{item.icon}</div>
                    <div className={styles.resultContent}>
                      <span className={styles.resultTitle}>{item.title}</span>
                      <span className={styles.resultSubtitle}>{item.subtitle}</span>
                    </div>
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
