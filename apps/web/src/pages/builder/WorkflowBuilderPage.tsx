import { useState } from 'react';
import { Button, Modal, Input } from '@repo/ui';
import { Zap, Play, CheckCircle2, AlertCircle, ArrowRight, Save, Plus, Pointer, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './WorkflowBuilderPage.module.css';

interface Node {
  id: string;
  type: 'trigger' | 'condition' | 'action';
  title: string;
  subtitle: string;
}

export function WorkflowBuilderPage() {
  const [nodes, setNodes] = useState<Node[]>([
    { id: 'node_1', type: 'trigger', title: 'Record Created', subtitle: 'Entity: Employee' },
    { id: 'node_2', type: 'condition', title: 'Condition', subtitle: 'Department = Engineering' },
    { id: 'node_3', type: 'action', title: 'Send Notification', subtitle: 'To: Engineering Managers' }
  ]);

  const [isNodeModalOpen, setIsNodeModalOpen] = useState(false);
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);
  const [nodeType, setNodeType] = useState<'trigger' | 'condition' | 'action'>('action');
  const [nodeTitle, setNodeTitle] = useState('');
  const [nodeSubtitle, setNodeSubtitle] = useState('');

  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleAddNodeClick = () => {
    setEditingNodeId(null);
    setNodeType('action');
    setNodeTitle('');
    setNodeSubtitle('');
    setIsNodeModalOpen(true);
  };

  const handleEditNodeClick = (node: Node) => {
    setEditingNodeId(node.id);
    setNodeType(node.type);
    setNodeTitle(node.title);
    setNodeSubtitle(node.subtitle);
    setIsNodeModalOpen(true);
  };

  const handleSaveNode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nodeTitle.trim()) return;

    if (editingNodeId) {
      setNodes(nodes.map(n => n.id === editingNodeId ? { ...n, type: nodeType, title: nodeTitle, subtitle: nodeSubtitle } : n));
    } else {
      setNodes([...nodes, { id: `node_${Math.random().toString(36).substr(2, 9)}`, type: nodeType, title: nodeTitle, subtitle: nodeSubtitle }]);
    }
    setIsNodeModalOpen(false);
    toast.success(editingNodeId ? 'Node updated' : 'Node added');
  };

  const handleDeleteNode = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNodes(nodes.filter(n => n.id !== id));
    toast.error('Node deleted');
  };
  const handleTestRun = () => {
    if (nodes.length === 0 || isRunning) return;
    setIsRunning(true);
    let currentIndex = 0;

    const runNext = () => {
      if (currentIndex >= nodes.length) {
        setIsRunning(false);
        setActiveNodeId(null);
        toast.success('Workflow executed successfully!');
        return;
      }
      setActiveNodeId(nodes[currentIndex].id);
      currentIndex++;
      setTimeout(runNext, 800);
    };

    runNext();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Workflow Builder</h1>
          <p className={styles.subtitle}>Visually automate business logic</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button variant="secondary" onClick={handleTestRun} disabled={isRunning}>
            <Play size={16} /> {isRunning ? 'Running...' : 'Test Run'}
          </Button>
          <Button variant="primary" onClick={() => toast.success('Workflow saved and activated!')} disabled={isRunning}><Save size={16} /> Save & Activate</Button>
        </div>
      </header>

      <div className={styles.canvas}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '2rem', paddingBottom: '6rem' }}>
          {nodes.map((node, index) => (
            <div key={node.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div 
                className={styles.node} 
                style={{ 
                  position: 'relative', 
                  top: 'auto', 
                  left: 'auto', 
                  marginBottom: '0',
                  boxShadow: activeNodeId === node.id ? '0 0 0 2px var(--color-primary-base)' : undefined,
                  transform: activeNodeId === node.id ? 'scale(1.05)' : 'none',
                  transition: 'all 0.3s ease'
                }} 
                onClick={() => !isRunning && handleEditNodeClick(node)}
              >
                <div className={styles.nodeHeader} style={{ justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div className={`${styles.nodeIcon} ${node.type === 'trigger' ? styles.nodeIconTrigger : node.type === 'condition' ? styles.nodeIconCondition : styles.nodeIconAction}`}>
                      {node.type === 'trigger' ? <Zap size={14} /> : node.type === 'condition' ? <AlertCircle size={14} /> : <CheckCircle2 size={14} />}
                    </div>
                    {node.title}
                  </div>
                  {!isRunning && (
                    <Button variant="secondary" size="sm" style={{ padding: '0.25rem', color: '#ef4444' }} onClick={(e) => handleDeleteNode(node.id, e)}>
                      <Trash2 size={14} />
                    </Button>
                  )}
                </div>
                <div className={styles.nodeBody}>
                  {node.subtitle}
                </div>
              </div>
              
              {index < nodes.length - 1 && (
                <div style={{ 
                  width: '2px', 
                  height: '40px', 
                  backgroundColor: activeNodeId === nodes[index+1].id ? 'var(--color-primary-base)' : 'var(--color-border-base)',
                  transition: 'background-color 0.3s ease'
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Floating Toolbar */}
        <div className={styles.toolbar}>
          <button className={styles.toolBtn} title="Select" onClick={() => toast.success('Select mode')}>
            <Pointer size={20} />
          </button>
          <button className={styles.toolBtn} title="Add Node" onClick={handleAddNodeClick}>
            <Plus size={20} />
          </button>
          <button className={styles.toolBtn} title="Connect Nodes" onClick={() => toast.success('Connection mode')}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <Modal 
        isOpen={isNodeModalOpen} 
        onClose={() => setIsNodeModalOpen(false)}
        title={editingNodeId ? "Edit Node" : "Add Node"}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsNodeModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleSaveNode} disabled={!nodeTitle.trim()}>Save Node</Button>
          </>
        }
      >
        <form onSubmit={handleSaveNode} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Node Type</label>
            <select 
              value={nodeType} 
              onChange={(e) => setNodeType(e.target.value as any)}
              style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-base)', backgroundColor: 'var(--color-bg-base)', color: 'var(--color-text-primary)' }}
            >
              <option value="trigger">Trigger</option>
              <option value="condition">Condition</option>
              <option value="action">Action</option>
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Title</label>
            <Input value={nodeTitle} onChange={(e) => setNodeTitle(e.target.value)} placeholder="e.g. Send Email" required />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Configuration Details</label>
            <Input value={nodeSubtitle} onChange={(e) => setNodeSubtitle(e.target.value)} placeholder="e.g. To: Managers" />
          </div>
        </form>
      </Modal>
    </div>
  );
}
