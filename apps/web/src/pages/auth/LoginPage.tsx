import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Input } from '@repo/ui';
import { Mail, Lock, Layers } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './LoginPage.module.css';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setIsLoading(true);
    
    // Simulate login for Tenant User
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Successfully logged in');
      navigate('/dashboard');
    }, 1000);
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
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
