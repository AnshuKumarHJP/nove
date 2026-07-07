import { Outlet, NavLink } from 'react-router-dom';
import { Building, ShieldAlert, CreditCard, LineChart, LogOut, Hexagon } from 'lucide-react';
import styles from './PlatformLayout.module.css';

export function PlatformLayout() {
  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <Hexagon className={styles.logoIcon} size={28} />
          <span>Nova Platform</span>
        </div>
        
        <nav className={styles.nav}>
          <div className={styles.navSection}>Platform Console</div>
          
          <NavLink to="/organizations" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <Building size={18} /><span>Organizations</span>
          </NavLink>

          <NavLink to="/impersonate" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <ShieldAlert size={18} /><span>Impersonate</span>
          </NavLink>

          <NavLink to="/subscriptions" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <CreditCard size={18} /><span>Subscriptions</span>
          </NavLink>

          <NavLink to="/analytics" className={({ isActive }) => [styles.navItem, isActive ? styles.active : ''].join(' ')}>
            <LineChart size={18} /><span>Platform Analytics</span>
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
