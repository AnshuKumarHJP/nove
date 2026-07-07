import { useState } from 'react';
import { Card, CardHeader, Input, Button, Modal } from '@repo/ui';
import { Search, Filter, MoreHorizontal } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './UsersPage.module.css';
import { mockUsers, type OrganizationUser } from '../../data/DummyData';

export function UsersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Member');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsInviteModalOpen(false);
      setInviteEmail('');
      toast.success(`Invitation sent to ${inviteEmail}`);
    }, 800);
  };

  const filteredUsers = mockUsers.filter(u => 
    u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: OrganizationUser['status']) => {
    switch(status) {
      case 'active': return <span className={`${styles.badge} ${styles.badgeActive}`}>Active</span>;
      case 'invited': return <span className={`${styles.badge} ${styles.badgeInvited}`}>Invited</span>;
      case 'disabled': return <span className={`${styles.badge} ${styles.badgeDisabled}`}>Disabled</span>;
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Users</h1>
          <p className={styles.subtitle}>Manage organization members and their access levels.</p>
        </div>
        <Button variant="primary" onClick={() => setIsInviteModalOpen(true)}>Invite User</Button>
      </header>

      <Card className={styles.gridCard} glass>
        <CardHeader style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
          <Input 
            placeholder="Search users..." 
            icon={<Search size={16} />} 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ maxWidth: '300px' }} 
          />
          <Button variant="secondary" leftIcon={<Filter size={16} />} onClick={() => toast('Filter options opened')}>Filter</Button>
        </CardHeader>
        
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>User</th>
                <th>Status</th>
                <th>Roles</th>
                <th>Joined</th>
                <th style={{ width: '50px' }}></th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className={styles.userInfo}>
                      {user.avatarUrl ? (
                        <img src={user.avatarUrl} alt={user.fullName} className={styles.avatar} />
                      ) : (
                        <div className={styles.avatar}>{user.fullName.charAt(0)}</div>
                      )}
                      <div>
                        <div className={styles.userName}>{user.fullName}</div>
                        <div className={styles.userEmail}>{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{getStatusBadge(user.status)}</td>
                  <td>
                    <div className={styles.roleTags}>
                      {user.roles.map(r => <span key={r} className={styles.roleTag}>{r}</span>)}
                    </div>
                  </td>
                  <td style={{ color: 'var(--color-text-secondary)' }}>
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <Button variant="secondary" style={{ padding: '0.5rem' }} onClick={() => toast.success(`Opened actions for ${user.fullName}`)}>
                      <MoreHorizontal size={16} />
                    </Button>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-secondary)' }}>
                    No users found matching "{searchTerm}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal 
        isOpen={isInviteModalOpen} 
        onClose={() => setIsInviteModalOpen(false)}
        title="Invite New User"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsInviteModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleInvite} disabled={isSubmitting || !inviteEmail}>
              {isSubmitting ? 'Sending...' : 'Send Invitation'}
            </Button>
          </>
        }
      >
        <form onSubmit={handleInvite} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Email Address</label>
            <Input 
              type="email"
              placeholder="e.g. colleague@example.com" 
              value={inviteEmail} 
              onChange={(e) => setInviteEmail(e.target.value)} 
              required 
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Assign Role</label>
            <select 
              value={inviteRole} 
              onChange={(e) => setInviteRole(e.target.value)}
              style={{ 
                padding: '0.5rem', 
                borderRadius: 'var(--radius-md)', 
                border: '1px solid var(--color-border-base)',
                backgroundColor: 'var(--color-bg-base)',
                color: 'var(--color-text-primary)'
              }}
            >
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
              <option value="Member">Member</option>
            </select>
          </div>
        </form>
      </Modal>
    </div>
  );
}
