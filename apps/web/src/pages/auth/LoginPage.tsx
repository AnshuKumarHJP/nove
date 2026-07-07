import { useNavigate } from 'react-router-dom';
import { Button, Card, Input } from '@repo/ui';
import { Mail, Lock, Layers } from 'lucide-react';
import styles from './LoginPage.module.css';

export function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login for Tenant User
    navigate('/dashboard');
  };

  return (
    <div className={styles.container}>
      <Card glass className={styles.loginCard}>
        <div className={styles.header}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <Layers size={48} color="var(--color-primary-base)" />
          </div>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>Sign in to your workspace</p>
        </div>

        <form className={styles.form} onSubmit={handleLogin}>
          <Input 
            label="Email Address" 
            placeholder="you@company.com" 
            type="email" 
            icon={<Mail size={18} />}
            required 
          />
          <Input 
            label="Password" 
            placeholder="••••••••" 
            type="password" 
            icon={<Lock size={18} />}
            required 
          />
          
          <div className={styles.actions}>
            <Button fullWidth size="lg" type="submit">
              Sign In
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
