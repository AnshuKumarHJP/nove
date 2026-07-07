import React from 'react';
import { Card, Button } from '@repo/ui';
import { Plus, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './RolesPermissionsPage.module.css';
import { mockRoles } from '../../data/DummyData';

export function RolesPermissionsPage() {

  const permissions = [
    { group: 'Users', items: ['users:read', 'users:create', 'users:update', 'users:delete'] },
    { group: 'Roles', items: ['roles:read', 'roles:manage'] },
    { group: 'Modules', items: ['modules:read', 'modules:manage'] },
    { group: 'Billing', items: ['billing:read', 'billing:manage'] },
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Roles & Permissions</h1>
          <p className={styles.subtitle}>Define access levels and assign them to users.</p>
        </div>
        <Button leftIcon={<Plus size={18} />} onClick={() => toast('Role creation modal opened')}>Create Role</Button>
      </header>

      <Card className={styles.gridCard} glass>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: '250px' }}>Permission</th>
                {mockRoles.map(role => (
                  <th key={role.id} style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                      <Shield size={16} style={{ color: role.isSystemRole ? 'var(--color-primary)' : 'inherit' }} />
                      {role.name}
                    </div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 'normal', color: 'var(--color-text-secondary)', marginTop: '4px' }}>
                      {role.userCount} users
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {permissions.map(group => (
                <React.Fragment key={group.group}>
                  <tr>
                    <td colSpan={mockRoles.length + 1} className={styles.permGroup}>
                      {group.group}
                    </td>
                  </tr>
                  {group.items.map(perm => (
                    <tr key={perm}>
                      <td style={{ paddingLeft: '2rem' }}>
                        <code>{perm}</code>
                      </td>
                      {mockRoles.map(role => (
                        <td key={`${role.id}-${perm}`} style={{ textAlign: 'center' }}>
                          <input 
                            type="checkbox" 
                            className={styles.checkbox}
                            defaultChecked={role.isSystemRole || (role.name === 'Manager' && perm.includes('read'))}
                            disabled={role.isSystemRole}
                            onChange={() => toast.success(`Updated ${perm} for ${role.name}`)}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
