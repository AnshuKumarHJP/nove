import { Card, CardHeader, CardTitle, CardContent } from '@repo/ui';
import styles from './RegisterOrgPage.module.css';

export function RegisterOrgPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>RegisterOrgPage</h1>
      <Card>
        <CardHeader>
          <CardTitle>Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Placeholder for RegisterOrgPage</p>
        </CardContent>
      </Card>
    </div>
  );
}
