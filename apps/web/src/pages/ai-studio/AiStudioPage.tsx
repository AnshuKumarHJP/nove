import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Database, Download } from 'lucide-react';
import { Button } from '@repo/ui';
import toast from 'react-hot-toast';
import styles from './AiStudioPage.module.css';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  isTyping?: boolean;
  hasSchema?: boolean;
}

export function AiStudioPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'ai', content: 'Hi there! I am your Nova AI Assistant. Describe the business app you want to build, and I will generate the database schema, forms, and workflows for you. For example: "Generate a CRM for a real estate agency."' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: inputValue };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    // Simulate AI thinking
    const typingMsg: Message = { id: 'typing', role: 'ai', content: '', isTyping: true };
    setMessages(prev => [...prev, typingMsg]);

    setTimeout(() => {
      setMessages(prev => prev.filter(m => m.id !== 'typing'));
      const aiResponse: Message = {
        id: Date.now().toString() + 1,
        role: 'ai',
        content: 'I have analyzed your request for a Real Estate CRM. Here is the proposed database architecture. It includes Properties, Clients, Showings, and Agents.',
        hasSchema: true
      };
      setMessages(prev => [...prev, aiResponse]);
      toast.success('Architecture generated successfully!');
    }, 2500);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Nova AI Studio</h1>
          <p className={styles.subtitle}>Prompt-to-Software generation</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text-secondary)', backgroundColor: 'var(--color-bg-elevated)', padding: '0.25rem 0.75rem', borderRadius: '1rem', border: '1px solid var(--color-border-base)' }}>
            <Sparkles size={14} color="#ec4899" />
            982 Credits remaining
          </span>
        </div>
      </header>

      <div className={styles.workspace}>
        <div className={styles.chatArea}>
          {messages.map(msg => (
            <div key={msg.id} className={`${styles.message} ${styles[msg.role]}`}>
              <div className={`${styles.avatar} ${styles[msg.role]}`}>
                {msg.role === 'ai' ? <Sparkles size={20} /> : 'U'}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '100%' }}>
                <div className={styles.bubble}>
                  {msg.isTyping ? (
                    <div className={styles.typing}>
                      <div className={styles.dot}></div>
                      <div className={styles.dot}></div>
                      <div className={styles.dot}></div>
                    </div>
                  ) : (
                    msg.content
                  )}
                </div>

                {msg.hasSchema && (
                  <div className={styles.schemaCard}>
                    <div className={styles.schemaHeader}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Database size={16} /> Generated Schema
                      </div>
                      <Button variant="secondary" size="sm" onClick={() => toast.success('Imported to Entity Designer!')} style={{ border: 'none', backgroundColor: 'white', color: 'var(--color-primary-base)' }}>
                        <Download size={14} style={{ marginRight: '4px' }} /> Import to Designer
                      </Button>
                    </div>
                    <div className={styles.schemaContent}>
                      <div>
                        <strong>Property</strong>
                        <div style={{ marginTop: '0.25rem' }}>
                          <span className={styles.entityBadge}>Id (UUID)</span>
                          <span className={styles.entityBadge}>Address (String)</span>
                          <span className={styles.entityBadge}>Price (Decimal)</span>
                          <span className={styles.entityBadge}>Status (Enum)</span>
                        </div>
                      </div>
                      <div style={{ marginTop: '0.5rem' }}>
                        <strong>Client</strong>
                        <div style={{ marginTop: '0.25rem' }}>
                          <span className={styles.entityBadge}>Id (UUID)</span>
                          <span className={styles.entityBadge}>Name (String)</span>
                          <span className={styles.entityBadge}>Email (String)</span>
                          <span className={styles.entityBadge}>Budget (Decimal)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className={styles.inputArea}>
          <div className={styles.inputWrapper}>
            <input 
              type="text" 
              className={styles.input} 
              placeholder="E.g., Generate a CRM for a real estate agency..."
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button className={styles.sendButton} onClick={handleSend}>
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
