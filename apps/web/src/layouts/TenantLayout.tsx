import { useState, useEffect } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Shield, Box, Settings, Database, FormInput, Activity, FileBarChart, History, LogOut, Layers, Code, CreditCard, Search, Folder, Server, Zap, Sparkles, Bell } from 'lucide-react';
import { CommandPalette } from '../components/CommandPalette';
import styles from './TenantLayout.module.css';

export function TenantLayout() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <Layers className={styles.logoIcon} size={28} />
          <span>Acme Corp</span>
        </div>
        
        <nav className={styles.nav}>
          <NavLink to="/dashboard" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <LayoutDashboard size={18} /><span>Dashboard</span>
          </NavLink>

          <div className={styles.navSection}>Administration</div>
          <NavLink to="/org-admin/users" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Users size={18} /><span>Users</span>
          </NavLink>
          <NavLink to="/org-admin/roles" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Shield size={18} /><span>Roles & Permissions</span>
          </NavLink>
          <NavLink to="/org-admin/modules" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Box size={18} /><span>Modules</span>
          </NavLink>
          <NavLink to="/org-admin/settings" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Settings size={18} /><span>Settings</span>
          </NavLink>
          <NavLink to="/org-admin/developer" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Code size={18} /><span>Developer</span>
          </NavLink>
          <NavLink to="/org-admin/billing" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <CreditCard size={18} /><span>Billing</span>
          </NavLink>
          <NavLink to="/audit-logs" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <History size={18} /><span>Audit Logs</span>
          </NavLink>

          <div className={styles.navSection}>Builder Suite</div>
          <NavLink to="/builder/entities" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Database size={18} /><span>Entity Designer</span>
          </NavLink>
          <NavLink to="/builder/forms" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <FormInput size={18} /><span>Form Builder</span>
          </NavLink>
          <NavLink to="/builder/workflows" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Activity size={18} /><span>Workflow Builder</span>
          </NavLink>
          <NavLink to="/builder/reports" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <FileBarChart size={18} /><span>Report Builder</span>
          </NavLink>
          <NavLink to="/builder/apis" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Server size={18} /><span>API Builder</span>
          </NavLink>
          <NavLink to="/builder/notifications" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Bell size={18} /><span>Notification Builder</span>
          </NavLink>

          <div className={styles.navSection}>Workspace</div>
          <NavLink to="/ai-studio" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')} style={{ color: '#ec4899', fontWeight: 600 }}>
            <Sparkles size={18} /><span>Nova AI Studio</span>
          </NavLink>
          <NavLink to="/documents" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Folder size={18} /><span>Documents</span>
          </NavLink>
          <NavLink to="/integrations" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Zap size={18} /><span>Integrations</span>
          </NavLink>

          <div className={styles.navSection}>Dynamic App (Example)</div>
          <NavLink to="/m/employees" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Users size={18} /><span>Employees</span>
          </NavLink>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className={styles.main}>
        <header className={styles.header} style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%' }}>
            <button 
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-base)', borderRadius: 'var(--radius-md)', color: 'var(--color-text-secondary)', cursor: 'pointer', fontSize: '0.875rem', flex: 1, maxWidth: '400px' }}
              onClick={() => setIsCommandPaletteOpen(true)}
            >
              <Search size={16} />
              Search commands, pages... (Ctrl+K)
            </button>
          </div>
          <div>
            <LogOut size={20} style={{ cursor: 'pointer', color: 'var(--color-text-secondary)' }} />
          </div>
        </header>
        <div className={styles.content}>
          <Outlet />
        </div>
      </main>

      <CommandPalette isOpen={isCommandPaletteOpen} onClose={() => setIsCommandPaletteOpen(false)} />
    </div>
  );
}
