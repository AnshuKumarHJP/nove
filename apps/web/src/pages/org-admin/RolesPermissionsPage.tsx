import React, { useState } from 'react';
import { Card, Button, Modal, Input } from '@repo/ui';
import { Plus, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './RolesPermissionsPage.module.css';
import { mockRoles, type Role } from '../../data/DummyData';

export function RolesPermissionsPage() {
  const [roles, setRoles] = useState<Role[]>(mockRoles);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRoleName, setNewRoleName] = useState('');

  const permissions = [
    { group: 'Users', items: ['users:read', 'users:create', 'users:update', 'users:delete'] },
    { group: 'Roles', items: ['roles:read', 'roles:manage'] },
    { group: 'Modules', items: ['modules:read', 'modules:manage'] },
    { group: 'Billing', items: ['billing:read', 'billing:manage'] },
  ];

  const handleCreateRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoleName.trim()) return;
    
    const newRole: Role = {
      id: `role_${Math.random().toString(36).substr(2, 9)}`,
      name: newRoleName,
      isSystemRole: false,
      userCount: 0
    };
    
    setRoles([...roles, newRole]);
    setNewRoleName('');
    setIsModalOpen(false);
    toast.success(`Role ${newRoleName} created successfully`);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Roles & Permissions</h1>
          <p className={styles.subtitle}>Define access levels and assign them to users.</p>
        </div>
        <Button variant="primary" leftIcon={<Plus size={18} />} onClick={() => setIsModalOpen(true)}>Create Role</Button>
      </header>

      <Card className={styles.gridCard} glass>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: '250px' }}>Permission</th>
                {roles.map(role => (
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
                    <td colSpan={roles.length + 1} className={styles.permGroup}>
                      {group.group}
                    </td>
                  </tr>
                  {group.items.map(perm => (
                    <tr key={perm}>
                      <td style={{ paddingLeft: '2rem' }}>
                        <code>{perm}</code>
                      </td>
                      {roles.map(role => (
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

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Create New Role"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleCreateRole} disabled={!newRoleName.trim()}>Create</Button>
          </>
        }
      >
        <form onSubmit={handleCreateRole} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Role Name</label>
            <Input 
              placeholder="e.g. Content Editor" 
              value={newRoleName} 
              onChange={(e) => setNewRoleName(e.target.value)} 
              required 
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
