import React, { useMemo, useState } from 'react';
import { BookOpen, FileText, Search, Terminal, X, Briefcase } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { STARTUP_TEMPLATES } from '../data/templates';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

const WORKSPACE_SHORTCUTS = [
  { path: '/workspace/dashboard', title: 'Startup Health Dashboard & Action Center' },
  { path: '/workspace/ideas', title: 'My Ideas & Weighted Scorecard' },
  { path: '/workspace/cofounders', title: 'My Co-Founders & 30-Day Working Trial' },
  { path: '/workspace/team', title: 'My Team & D/C/S/J Decision Rights' },
  { path: '/workspace/discovery', title: 'Customer Discoveries & Hypotheses' },
  { path: '/workspace/product', title: 'Product Roadmap, PRD & PMF Dashboard' },
  { path: '/workspace/agents', title: 'AI Agent Registry & Work Contracts' },
  { path: '/workspace/sales', title: 'Sales Pipeline & First 10 Customers' },
  { path: '/workspace/distribution', title: 'Distribution Strategy Lab' },
  { path: '/workspace/finance', title: 'Financial Models & Unit Economics' },
  { path: '/workspace/reviews', title: 'Weekly Reviews & Three Flywheels' },
];

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        chapters: CHAPTERS.slice(0, 4),
        templates: STARTUP_TEMPLATES.slice(0, 4),
        modules: WORKSPACE_SHORTCUTS.slice(0, 4),
      };
    }
    return {
      chapters: CHAPTERS.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.keyConcept.toLowerCase().includes(q) ||
          c.masterPromptTitle.toLowerCase().includes(q) ||
          `chapter ${c.number}`.includes(q)
      ).slice(0, 6),
      templates: STARTUP_TEMPLATES.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.purpose.toLowerCase().includes(q)
      ).slice(0, 6),
      modules: WORKSPACE_SHORTCUTS.filter((m) => m.title.toLowerCase().includes(q)).slice(0, 5),
    };
  }, [query]);

  if (!open) return null;

  const go = (path: string) => {
    onNavigate(path);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search chapters, templates, prompts, and workspace"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.9rem 1.1rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <Search size={18} color="var(--accent-teal)" />
          <input
            type="text"
            className="input"
            style={{ border: 'none', padding: '0.3rem', fontSize: '1rem' }}
            placeholder="Search 16 chapters, 55 templates, prompts, or workspace tools..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <button type="button" className="btn btn-ghost btn-icon" onClick={onClose} aria-label="Close search">
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '1rem 1.15rem', maxHeight: '68vh', overflowY: 'auto' }}>
          {results.chapters.length > 0 && (
            <div style={{ marginBottom: '1.1rem' }}>
              <div className="ws-group-title" style={{ paddingLeft: 0 }}>
                Chapters &amp; Master Prompts
              </div>
              {results.chapters.map((ch) => (
                <button
                  key={ch.number}
                  type="button"
                  className="ws-nav-btn"
                  onClick={() => go(`/chapters/${ch.number}`)}
                >
                  <span className="ws-nav-left">
                    <BookOpen size={15} color="var(--accent-teal)" />
                    <span>
                      <strong>Ch. {ch.number}:</strong> {ch.title}
                    </span>
                  </span>
                  <span className="badge badge-neutral">Workshop</span>
                </button>
              ))}
            </div>
          )}

          {results.templates.length > 0 && (
            <div style={{ marginBottom: '1.1rem' }}>
              <div className="ws-group-title" style={{ paddingLeft: 0 }}>
                Startup Artifact Templates
              </div>
              {results.templates.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  className="ws-nav-btn"
                  onClick={() => go(`/toolkit?template=${tpl.id}`)}
                >
                  <span className="ws-nav-left">
                    <FileText size={15} color="var(--accent-teal)" />
                    <span>{tpl.title}</span>
                  </span>
                  <span className="badge badge-teal">{tpl.category}</span>
                </button>
              ))}
            </div>
          )}

          {results.modules.length > 0 && (
            <div>
              <div className="ws-group-title" style={{ paddingLeft: 0 }}>
                Connected Workspace Modules
              </div>
              {results.modules.map((m) => (
                <button
                  key={m.path}
                  type="button"
                  className="ws-nav-btn"
                  onClick={() => go(m.path)}
                >
                  <span className="ws-nav-left">
                    <Briefcase size={15} color="var(--accent-teal)" />
                    <span>{m.title}</span>
                  </span>
                  <Terminal size={13} color="var(--ink-muted)" />
                </button>
              ))}
            </div>
          )}

          {results.chapters.length === 0 &&
            results.templates.length === 0 &&
            results.modules.length === 0 && (
              <p style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                No matching chapters, templates, or tools for &ldquo;{query}&rdquo;.
              </p>
            )}
        </div>
      </div>
    </div>
  );
};
