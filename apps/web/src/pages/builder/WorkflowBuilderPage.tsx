import { Button } from '@repo/ui';
import { Zap, Play, CheckCircle2, AlertCircle, ArrowRight, Save, Plus, Pointer } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './WorkflowBuilderPage.module.css';

export function WorkflowBuilderPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Workflow Builder</h1>
          <p className={styles.subtitle}>Visually automate business logic</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button variant="secondary" onClick={() => toast.success('Testing workflow...')}><Play size={16} /> Test</Button>
          <Button variant="primary" onClick={() => toast.success('Workflow saved and activated!')}><Save size={16} /> Save & Activate</Button>
        </div>
      </header>

      <div className={styles.canvas}>
        {/* Connection lines (Simulated with div for visual effect) */}
        <div className={styles.connection} style={{ height: '60px', top: '160px', left: 'calc(50% - 1px)' }} />
        <div className={styles.connection} style={{ height: '60px', top: '280px', left: 'calc(50% - 1px)' }} />

        {/* Nodes */}
        <div className={styles.node} style={{ top: '100px', left: 'calc(50% - 100px)', zIndex: 10 }} onClick={() => toast('Trigger Node config opened')}>
          <div className={styles.nodeHeader}>
            <div className={`${styles.nodeIcon} ${styles.nodeIconTrigger}`}><Zap size={14} /></div>
            Record Created
          </div>
          <div className={styles.nodeBody}>
            Entity: <strong>Employee</strong>
          </div>
        </div>

        <div className={styles.node} style={{ top: '220px', left: 'calc(50% - 100px)', zIndex: 10 }} onClick={() => toast('Condition Node config opened')}>
          <div className={styles.nodeHeader}>
            <div className={`${styles.nodeIcon} ${styles.nodeIconCondition}`}><AlertCircle size={14} /></div>
            Condition
          </div>
          <div className={styles.nodeBody}>
            Department = <em>Engineering</em>
          </div>
        </div>

        <div className={styles.node} style={{ top: '340px', left: 'calc(50% - 100px)', zIndex: 10 }} onClick={() => toast('Action Node config opened')}>
          <div className={styles.nodeHeader}>
            <div className={`${styles.nodeIcon} ${styles.nodeIconAction}`}><CheckCircle2 size={14} /></div>
            Send Notification
          </div>
          <div className={styles.nodeBody}>
            To: <strong>Engineering Managers</strong>
          </div>
        </div>

        {/* Floating Toolbar */}
        <div className={styles.toolbar}>
          <button className={styles.toolBtn} title="Select" onClick={() => toast.success('Select mode')}>
            <Pointer size={20} />
          </button>
          <button className={styles.toolBtn} title="Add Node" onClick={() => toast.success('Node palette opened')}>
            <Plus size={20} />
          </button>
          <button className={styles.toolBtn} title="Connect Nodes" onClick={() => toast.success('Connection mode')}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
