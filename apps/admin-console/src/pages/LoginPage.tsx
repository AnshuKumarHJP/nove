import { useNavigate } from 'react-router-dom';
import { Button, Card, Input } from '@repo/ui';
import { Mail, Lock, Hexagon } from 'lucide-react';
import styles from './LoginPage.module.css';

export function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login for Platform Admin
    navigate('/builder');
  };

  return (
    <div className={styles.container}>
      <Card glass className={styles.loginCard}>
        <div className={styles.header}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <Hexagon size={48} color="var(--color-primary-base)" />
          </div>
          <h1 className={styles.title}>Nova <span className="text-gradient">Platform</span></h1>
          <p className={styles.subtitle}>Sign in as Platform Administrator</p>
        </div>

        <form className={styles.form} onSubmit={handleLogin}>
          <Input 
            label="Admin Email" 
            placeholder="admin@nova.dev" 
            type="email" 
            icon={<Mail size={18} />}
            required 
          />
          <Input 
            label="Master Password" 
            placeholder="••••••••" 
            type="password" 
            icon={<Lock size={18} />}
            required 
          />
          
          <div className={styles.actions}>
            <Button fullWidth size="lg" type="submit">
              Access Platform
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
