import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Shield, Box, Settings, Database, FormInput, Activity, FileBarChart, History, LogOut, Layers } from 'lucide-react';
import styles from './TenantLayout.module.css';

export function TenantLayout() {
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

          <div className={styles.navSection}>Dynamic App (Example)</div>
          <NavLink to="/m/employees" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Users size={18} /><span>Employees</span>
          </NavLink>
        </nav>
      </aside>
      
      <main className={styles.main}>
        <header className={styles.header}>
          <div>
            <LogOut size={20} style={{ cursor: 'pointer', color: 'var(--color-text-secondary)' }} />
          </div>
        </header>
        <div className={styles.content}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
