import { useState } from 'react';
import { Card, CardHeader, CardContent, Button, Input } from '@repo/ui';
import { Type, CheckSquare, Calendar, ChevronDown, Save, Play, Trash2, Edit2 } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './FormBuilderPage.module.css';

interface FormComponent {
  id: string;
  type: string;
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
}

export function FormBuilderPage() {
  const componentsPalette = [
    { id: 'text', label: 'Short Text', icon: <Type size={16} /> },
    { id: 'longtext', label: 'Long Text', icon: <Type size={16} /> },
    { id: 'checkbox', label: 'Checkbox', icon: <CheckSquare size={16} /> },
    { id: 'dropdown', label: 'Dropdown', icon: <ChevronDown size={16} /> },
    { id: 'date', label: 'Date Picker', icon: <Calendar size={16} /> },
  ];

  const [formComponents, setFormComponents] = useState<FormComponent[]>([
    { id: 'comp_1', type: 'text', label: 'First Name', placeholder: 'Enter first name', required: true },
    { id: 'comp_2', type: 'dropdown', label: 'Department', options: ['Engineering', 'Marketing'], required: true }
  ]);

  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const handleAddComponent = (type: string, label: string) => {
    const newComp: FormComponent = {
      id: `comp_${Math.random().toString(36).substr(2, 9)}`,
      type,
      label,
      placeholder: `Enter ${label.toLowerCase()}`,
      required: false,
      options: type === 'dropdown' ? ['Option 1', 'Option 2'] : undefined
    };
    setFormComponents([...formComponents, newComp]);
    setSelectedComponentId(newComp.id);
    toast.success(`Added ${label} to form`);
  };

  const handleUpdateComponent = (updates: Partial<FormComponent>) => {
    if (!selectedComponentId) return;
    setFormComponents(formComponents.map(c => 
      c.id === selectedComponentId ? { ...c, ...updates } : c
    ));
  };

  const handleDeleteComponent = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFormComponents(formComponents.filter(c => c.id !== id));
    if (selectedComponentId === id) setSelectedComponentId(null);
    toast.error('Component deleted');
  };

  const selectedComp = formComponents.find(c => c.id === selectedComponentId);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Form Builder</h1>
          <p className={styles.subtitle}>Design data entry forms via drag-and-drop</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button 
            variant="secondary" 
            leftIcon={isPreviewMode ? <Edit2 size={16} /> : <Play size={16} />} 
            onClick={() => {
              setIsPreviewMode(!isPreviewMode);
              setSelectedComponentId(null);
            }}
          >
            {isPreviewMode ? 'Exit Preview' : 'Preview'}
          </Button>
          <Button variant="primary" leftIcon={<Save size={16} />} onClick={() => toast.success('Form saved successfully!')}>Save Form</Button>
        </div>
      </header>

      <div className={styles.workspace}>
        {/* Components Palette */}
        {!isPreviewMode && (
          <div className={styles.sidebar}>
            <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>Components</h3>
            <Card glass style={{ height: '100%', overflowY: 'auto' }}>
              <CardContent style={{ padding: '1rem' }}>
                {componentsPalette.map(comp => (
                  <div key={comp.id} className={styles.componentItem} onClick={() => handleAddComponent(comp.id, comp.label)}>
                    {comp.icon}
                    <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{comp.label}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Canvas */}
        <div className={styles.canvas} style={{ width: isPreviewMode ? '100%' : undefined }}>
          <div className={styles.formPreview} style={{ margin: isPreviewMode ? '0 auto' : undefined, maxWidth: isPreviewMode ? '800px' : undefined }}>
            <Card style={{ backgroundColor: 'var(--color-bg-base)', border: isPreviewMode ? 'none' : undefined, boxShadow: isPreviewMode ? '0 10px 30px rgba(0,0,0,0.2)' : undefined }}>
              <CardHeader>
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Employee Onboarding Form</h2>
              </CardHeader>
              <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {formComponents.map(comp => (
                  <div 
                    key={comp.id} 
                    style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: '0.5rem',
                      padding: isPreviewMode ? '0' : '0.5rem',
                      borderRadius: 'var(--radius-md)',
                      border: !isPreviewMode && selectedComponentId === comp.id ? '2px solid var(--color-primary)' : '2px solid transparent',
                      position: 'relative',
                      cursor: isPreviewMode ? 'default' : 'pointer'
                    }}
                    onClick={() => !isPreviewMode && setSelectedComponentId(comp.id)}
                  >
                    <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                      {comp.label} {comp.required && <span style={{ color: '#ef4444' }}>*</span>}
                    </label>
                    
                    {comp.type === 'dropdown' ? (
                      <select style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-base)', backgroundColor: 'var(--color-bg-elevated)', color: 'var(--color-text-primary)', pointerEvents: isPreviewMode ? 'auto' : 'none' }}>
                        {comp.options?.map((opt, i) => <option key={i}>{opt}</option>)}
                      </select>
                    ) : comp.type === 'checkbox' ? (
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <input type="checkbox" style={{ pointerEvents: isPreviewMode ? 'auto' : 'none', width: '16px', height: '16px' }} />
                      </div>
                    ) : comp.type === 'longtext' ? (
                      <textarea placeholder={comp.placeholder} style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-base)', backgroundColor: 'transparent', color: 'var(--color-text-primary)', pointerEvents: isPreviewMode ? 'auto' : 'none', minHeight: '100px' }} />
                    ) : (
                      <Input placeholder={comp.placeholder} style={{ pointerEvents: isPreviewMode ? 'auto' : 'none' }} />
                    )}

                    {!isPreviewMode && selectedComponentId === comp.id && (
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        style={{ position: 'absolute', top: '-10px', right: '-10px', padding: '4px', borderRadius: '50%', color: '#ef4444' }}
                        onClick={(e) => handleDeleteComponent(comp.id, e)}
                      >
                        <Trash2 size={14} />
                      </Button>
                    )}
                  </div>
                ))}
                {!isPreviewMode && (
                  <div className={styles.dropzone}>
                    + Drag components here
                  </div>
                )}
                {isPreviewMode && (
                  <Button variant="primary" style={{ marginTop: '1rem' }} onClick={() => toast.success('Form submitted successfully (Preview)')}>Submit</Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Properties Panel */}
        {!isPreviewMode && (
          <div className={styles.sidebar}>
          <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>Properties</h3>
          <Card glass style={{ height: '100%' }}>
            <CardContent style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {selectedComp ? (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Field Label</label>
                    <Input value={selectedComp.label} onChange={(e) => handleUpdateComponent({ label: e.target.value })} />
                  </div>
                  {['text', 'longtext', 'date'].includes(selectedComp.type) && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Placeholder</label>
                      <Input value={selectedComp.placeholder || ''} onChange={(e) => handleUpdateComponent({ placeholder: e.target.value })} />
                    </div>
                  )}
                  {selectedComp.type === 'dropdown' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Options (comma separated)</label>
                      <Input value={selectedComp.options?.join(', ')} onChange={(e) => handleUpdateComponent({ options: e.target.value.split(',').map(s => s.trim()) })} />
                    </div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                    <input 
                      type="checkbox" 
                      id="req" 
                      checked={selectedComp.required} 
                      onChange={(e) => handleUpdateComponent({ required: e.target.checked })} 
                    />
                    <label htmlFor="req" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Required field</label>
                  </div>
                </>
              ) : (
                <div style={{ color: 'var(--color-text-secondary)', textAlign: 'center', marginTop: '2rem' }}>
                  Select a component on the canvas to edit its properties
                </div>
              )}
            </CardContent>
          </Card>
          </div>
        )}
      </div>
    </div>
  );
}
