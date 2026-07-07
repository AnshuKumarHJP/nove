import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Input } from '@repo/ui';
import { Building, Mail, Lock, Layers } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './LoginPage.module.css';

export function RegisterOrgPage() {
  const navigate = useNavigate();
  const [orgName, setOrgName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName || !email || !password) return;
    
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Organization registered successfully!');
      navigate('/login');
    }, 1500);
  };

  return (
    <div className={styles.container}>
      <Card glass className={styles.loginCard}>
        <div className={styles.header}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <Layers size={48} color="var(--color-primary-base)" />
          </div>
          <h1 className={styles.title}>Create Workspace</h1>
          <p className={styles.subtitle}>Start building your enterprise app</p>
        </div>

        <form className={styles.form} onSubmit={handleRegister}>
          <Input 
            label="Organization Name" 
            placeholder="Acme Corp" 
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            icon={<Building size={18} />}
            required 
            disabled={isLoading}
          />
          <Input 
            label="Work Email" 
            placeholder="admin@acme.com" 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<Mail size={18} />}
            required 
            disabled={isLoading}
          />
          <Input 
            label="Password" 
            placeholder="••••••••" 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<Lock size={18} />}
            required 
            disabled={isLoading}
          />
          
          <div className={styles.actions}>
            <Button fullWidth size="lg" type="submit" disabled={isLoading}>
              {isLoading ? 'Creating Workspace...' : 'Register'}
            </Button>
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem' }}>
            <span style={{ color: 'var(--color-text-secondary)' }}>Already have an account? </span>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/login'); }} style={{ color: 'var(--color-primary-base)', textDecoration: 'none', fontWeight: 500 }}>Sign in</a>
          </div>
        </form>
      </Card>
    </div>
  );
}
