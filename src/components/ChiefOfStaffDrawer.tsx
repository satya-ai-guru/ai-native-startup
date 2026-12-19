import React, { useState } from 'react';
import { ArrowRight, Send, ShieldCheck, Sparkles, X } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import {
  askChiefOfStaff,
  CHIEF_EXAMPLE_QUESTIONS,
  type ChiefResponse,
} from '../utils/chiefOfStaff';

interface ChiefDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
  onNavigate: (path: string) => void;
}

interface ChatEntry {
  role: 'user' | 'assistant';
  text: string;
  structured?: ChiefResponse;
}

export const ChiefOfStaffDrawer: React.FC<ChiefDrawerProps> = ({
  open,
  onClose,
  onOpen,
  onNavigate,
}) => {
  const { activeWorkspace } = useWorkspace();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<ChatEntry[]>([
    {
      role: 'assistant',
      text: `I am your Founder Chief of Staff for "${activeWorkspace.startup.name}". I inspect your live local workspace (ideas, interviews, hypotheses, agents, pipeline, unit economics, and 90-day plan) to identify your #1 constraint and challenge unsupported assumptions. Ask a question below or pick a prompt.`,
    },
  ]);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    const response = askChiefOfStaff(trimmed, activeWorkspace);
    setHistory((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: response.answer, structured: response },
    ]);
    setInput('');
  };

  if (!open) {
    return (
      <button
        type="button"
        className="btn btn-navy chief-drawer-fab no-print"
        onClick={onOpen}
        aria-label="Open Founder Chief of Staff"
      >
        <Sparkles size={16} /> Chief of Staff
      </button>
    );
  }

  return (
    <aside
      className="chief-drawer no-print"
      aria-label="Founder Chief of Staff Assistant"
    >
      <div className="chief-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700 }}>
            <Sparkles size={16} color="#5eead4" />
            Founder Chief of Staff
          </div>
          <div style={{ fontSize: '0.73rem', color: 'var(--ink-on-dark-muted)', marginTop: '0.15rem' }}>
            Local deterministic rule-based advisor • Private data stays in browser
          </div>
        </div>
        <button
          type="button"
          className="btn btn-ghost btn-icon"
          style={{ color: '#fff' }}
          onClick={onClose}
          aria-label="Close Chief of Staff"
        >
          <X size={18} />
        </button>
      </div>

      <div
        style={{
          padding: '0.55rem 0.9rem',
          background: 'var(--bg-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
          fontSize: '0.75rem',
          color: 'var(--ink-secondary)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
        }}
      >
        <ShieldCheck size={14} color="var(--accent-teal)" />
        <span>
          <strong>Transparent Mode:</strong> Local workspace rules active (no external LLM API connected). Human authorization required for external actions.
        </span>
      </div>

      <div className="chief-messages">
        {history.map((entry, idx) => (
          <div key={idx} className={`chief-msg ${entry.role}`}>
            <div>{entry.text}</div>
            {entry.structured && (
              <div style={{ marginTop: '0.75rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.65rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-teal)', marginBottom: '0.25rem' }}>
                  WORKSPACE EVIDENCE CITED
                </div>
                <ul style={{ margin: '0 0 0.55rem', paddingLeft: '1.1rem', fontSize: '0.8rem' }}>
                  {entry.structured.evidenceCited.map((ev, i) => (
                    <li key={i}>{ev}</li>
                  ))}
                </ul>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-amber)', marginBottom: '0.25rem' }}>
                  ASSUMPTIONS TO CHALLENGE
                </div>
                <ul style={{ margin: '0 0 0.6rem', paddingLeft: '1.1rem', fontSize: '0.8rem' }}>
                  {entry.structured.assumptionsToChallenge.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Next Action: {entry.structured.recommendedAction}
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => {
                    onNavigate(`/chapters/${entry.structured?.suggestedChapter}`);
                    onClose();
                  }}
                >
                  Open Chapter {entry.structured.suggestedChapter} <ArrowRight size={13} />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div
        style={{
          padding: '0.65rem 0.9rem',
          borderTop: '1px solid var(--border-subtle)',
          background: 'var(--bg-surface)',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: '0.35rem',
            overflowX: 'auto',
            paddingBottom: '0.55rem',
            marginBottom: '0.45rem',
          }}
        >
          {CHIEF_EXAMPLE_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              className="btn btn-sm btn-secondary"
              style={{ whiteSpace: 'nowrap', fontSize: '0.74rem' }}
              onClick={() => sendQuestion(q)}
            >
              {q}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
          style={{ display: 'flex', gap: '0.45rem' }}
        >
          <input
            type="text"
            className="input"
            placeholder="Ask your Founder Chief of Staff..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-icon" aria-label="Send question">
            <Send size={15} />
          </button>
        </form>
      </div>
    </aside>
  );
};
