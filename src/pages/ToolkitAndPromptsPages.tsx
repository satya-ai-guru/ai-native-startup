import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Download,
  FileJson,
  FileSpreadsheet,
  FileText,
  Printer,
  RotateCcw,
  Save,
  Sparkles,
} from 'lucide-react';
import { STARTUP_TEMPLATES, TEMPLATE_CATEGORIES } from '../data/templates';
import { CHAPTERS } from '../data/chapters';
import { useWorkspace } from '../context/WorkspaceContext';
import {
  exportTemplateCsv,
  exportTemplateJson,
  exportTemplateMarkdown,
  printDocument,
} from '../utils/exporters';

/* ============================================================================
 * INTERACTIVE STARTUP TOOLKIT (55 TEMPLATES ACROSS ALL 12 CATEGORIES)
 * ============================================================================ */
export const ToolkitPage: React.FC<{ initialTemplateId?: string }> = ({ initialTemplateId }) => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeId, setActiveId] = useState<string>(initialTemplateId || STARTUP_TEMPLATES[0].id);
  const [showFictional, setShowFictional] = useState<boolean>(activeWorkspace.meta.isDemo);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return STARTUP_TEMPLATES.filter((t) => {
      const catOk = selectedCategory === 'All' || t.category === selectedCategory;
      const qOk =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.purpose.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCategory, searchTerm]);

  const activeTemplate =
    STARTUP_TEMPLATES.find((t) => t.id === activeId) || filtered[0] || STARTUP_TEMPLATES[0];

  const savedValues = activeWorkspace.savedTemplates[activeTemplate.id] || {};
  const currentValues: Record<string, string> = showFictional
    ? { ...activeTemplate.fictionalExample, ...savedValues }
    : savedValues;

  const setFieldValue = (key: string, value: string) => {
    updateWorkspace((prev) => ({
      ...prev,
      savedTemplates: {
        ...prev.savedTemplates,
        [activeTemplate.id]: {
          ...(prev.savedTemplates[activeTemplate.id] || {}),
          [key]: value,
        },
      },
    }));
  };

  const loadFlowPilotExample = () => {
    setShowFictional(true);
    updateWorkspace((prev) => ({
      ...prev,
      savedTemplates: {
        ...prev.savedTemplates,
        [activeTemplate.id]: { ...activeTemplate.fictionalExample },
      },
    }));
  };

  const clearTemplateFields = () => {
    setShowFictional(false);
    updateWorkspace((prev) => {
      const copy = { ...prev.savedTemplates };
      delete copy[activeTemplate.id];
      return { ...prev, savedTemplates: copy };
    });
  };

  const copyAiPrompt = async () => {
    try {
      await navigator.clipboard.writeText(activeTemplate.aiPrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="container section">
      <div style={{ maxWidth: '72ch', marginBottom: '1.5rem' }}>
        <span className="badge badge-teal">
          12 CATEGORIES • {STARTUP_TEMPLATES.length} REUSABLE ARTIFACT TEMPLATES
        </span>
        <h1 style={{ marginTop: '0.5rem' }}>Interactive Startup Toolkit</h1>
        <p>
          Every template includes purpose, instructions, live editable fields saved to your workspace, a completed fictional FlowPilot AI example, an associated AI prompt, quality criteria, next actions, and Markdown, CSV, JSON, and printable PDF exports.
        </p>
      </div>

      {/* Category Filter */}
      <div className="btn-row" style={{ marginBottom: '1rem' }}>
        <button
          type="button"
          className={`btn btn-sm ${selectedCategory === 'All' ? 'btn-navy' : 'btn-secondary'}`}
          onClick={() => setSelectedCategory('All')}
        >
          All ({STARTUP_TEMPLATES.length})
        </button>
        {TEMPLATE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`btn btn-sm ${selectedCategory === cat ? 'btn-navy' : 'btn-secondary'}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid-sidebar">
        {/* Template Selector Rail */}
        <aside className="card" style={{ padding: '0.9rem', maxHeight: '78vh', overflowY: 'auto' }}>
          <input
            type="text"
            className="input"
            placeholder="Filter templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ marginBottom: '0.75rem' }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            {filtered.map((tpl) => {
              const hasSaved = !!activeWorkspace.savedTemplates[tpl.id];
              return (
                <button
                  key={tpl.id}
                  type="button"
                  className={`ws-nav-btn ${tpl.id === activeTemplate.id ? 'active' : ''}`}
                  onClick={() => {
                    setActiveId(tpl.id);
                    setShowFictional(activeWorkspace.meta.isDemo);
                  }}
                >
                  <span style={{ fontSize: '0.83rem' }}>
                    {tpl.title}
                    <div style={{ fontSize: '0.71rem', color: 'var(--ink-muted)' }}>
                      {tpl.category} • Ch. {tpl.chapterRef}
                    </div>
                  </span>
                  {hasSaved && <CheckCircle2 size={14} color="var(--accent-teal)" />}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Template Studio */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
            <div>
              <div className="btn-row" style={{ marginBottom: '0.4rem' }}>
                <span className="badge badge-teal">{activeTemplate.category}</span>
                <span className="badge badge-neutral">Chapter {activeTemplate.chapterRef}</span>
                {showFictional && (
                  <span className="badge badge-amber">Fictional FlowPilot Example Loaded</span>
                )}
              </div>
              <h2 style={{ marginBottom: '0.25rem' }}>{activeTemplate.title}</h2>
              <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>
                <strong>1. Purpose:</strong> {activeTemplate.purpose}
              </p>
            </div>
            <div className="btn-row no-print">
              <button type="button" className="btn btn-sm btn-secondary" onClick={loadFlowPilotExample}>
                Load Fictional Example
              </button>
              <button type="button" className="btn btn-sm btn-ghost" onClick={clearTemplateFields}>
                <RotateCcw size={13} /> Blank Form
              </button>
            </div>
          </div>

          <div className="panel-subtle" style={{ marginBottom: '1.25rem', fontSize: '0.86rem' }}>
            <strong>2. Instructions:</strong> {activeTemplate.instructions}
          </div>

          {/* 3. Live Editable Fields */}
          <h3>3. Editable Fields</h3>
          <div style={{ marginTop: '0.65rem' }}>
            {activeTemplate.fields.map((field) => (
              <div key={field.key} className="field">
                <label htmlFor={`tpl-${activeTemplate.id}-${field.key}`}>{field.label}</label>
                {field.type === 'textarea' ? (
                  <textarea
                    id={`tpl-${activeTemplate.id}-${field.key}`}
                    className="textarea"
                    value={currentValues[field.key] || ''}
                    placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}...`}
                    onChange={(e) => setFieldValue(field.key, e.target.value)}
                  />
                ) : (
                  <input
                    id={`tpl-${activeTemplate.id}-${field.key}`}
                    type={field.type === 'number' ? 'number' : 'text'}
                    className="input"
                    value={currentValues[field.key] || ''}
                    placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}...`}
                    onChange={(e) => setFieldValue(field.key, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>

          {/* 8. Save & Export Actions */}
          <div className="panel-subtle no-print" style={{ margin: '1.25rem 0' }}>
            <h4 style={{ marginBottom: '0.65rem' }}>Save &amp; Export Options</h4>
            <div className="btn-row">
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={() => {
                  setSavedBanner(true);
                  setTimeout(() => setSavedBanner(false), 2000);
                }}
              >
                <Save size={14} /> {savedBanner ? 'Saved to Workspace!' : 'Save to Workspace'}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => exportTemplateMarkdown(activeTemplate, currentValues, showFictional)}
              >
                <FileText size={14} /> Export Markdown (.md)
              </button>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => exportTemplateCsv(activeTemplate, currentValues)}
              >
                <FileSpreadsheet size={14} /> Export CSV
              </button>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => exportTemplateJson(activeTemplate, currentValues)}
              >
                <FileJson size={14} /> Export JSON
              </button>
              <button type="button" className="btn btn-sm btn-secondary" onClick={printDocument}>
                <Printer size={14} /> Print / PDF
              </button>
            </div>
          </div>

          {/* 5. Associated AI Prompt */}
          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
              <h4 style={{ marginBottom: 0 }}>
                <Sparkles size={15} color="var(--accent-teal)" style={{ verticalAlign: 'text-bottom' }} /> 5. Associated AI Prompt
              </h4>
              <button type="button" className="btn btn-sm btn-secondary" onClick={copyAiPrompt}>
                <Copy size={13} /> {copiedPrompt ? 'Copied!' : 'Copy Prompt'}
              </button>
            </div>
            <pre className="prompt-box">{activeTemplate.aiPrompt}</pre>
          </div>

          {/* 6 & 7. Quality Criteria + Suggested Next Actions */}
          <div className="grid grid-2">
            <div className="panel-subtle">
              <h4>6. Quality &amp; Validation Criteria</h4>
              <ul style={{ paddingLeft: '1.15rem', margin: 0, fontSize: '0.84rem' }}>
                {activeTemplate.qualityCriteria.map((c, i) => (
                  <li key={i} style={{ marginBottom: '0.3rem' }}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="panel-subtle">
              <h4>7. Suggested Next Actions</h4>
              <ul style={{ paddingLeft: '1.15rem', margin: 0, fontSize: '0.84rem' }}>
                {activeTemplate.nextActions.map((a, i) => (
                  <li key={i} style={{ marginBottom: '0.3rem' }}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * AI AGENT PROMPT LIBRARY (ALL 16 MASTER PROMPTS + AUTO-FILL)
 * ============================================================================ */
export const PromptLibraryPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const { activeWorkspace } = useWorkspace();
  const [search, setSearch] = useState('');
  const [useWorkspaceFill, setUseWorkspaceFill] = useState(true);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const filtered = CHAPTERS.filter(
    (c) =>
      !search.trim() ||
      c.masterPromptTitle.toLowerCase().includes(search.toLowerCase()) ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.masterPrompt.toLowerCase().includes(search.toLowerCase())
  );

  const formatPrompt = (raw: string) => {
    if (!useWorkspaceFill) return raw;
    return raw
      .replace(/\[company\]/gi, activeWorkspace.startup.name)
      .replace(/\[segment\]|\[potential customer segment\]|\[target segment\]/gi, activeWorkspace.startup.segment)
      .replace(/\[problem or idea\]|\[describe it\]|\[description\]/gi, activeWorkspace.startup.problemStatement)
      .replace(/\[stage\]/gi, activeWorkspace.startup.stage);
  };

  const copyText = async (num: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(num);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  const downloadAllPrompts = () => {
    const md = CHAPTERS.map(
      (c) =>
        `## Chapter ${c.number}: ${c.masterPromptTitle}\n\n\`\`\`text\n${formatPrompt(c.masterPrompt)}\n\`\`\`\n\n**Critical Review Prompt:** ${c.criticalReviewPrompt}\n`
    ).join('\n---\n\n');
    const blob = new Blob([`# The AI-Native Startup — 16 Master Prompts\n\n${md}`], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ai-native-startup-master-prompts.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ maxWidth: '66ch' }}>
          <span className="badge badge-teal">16 VERBATIM MASTER PROMPTS + CRITICAL REVIEWS</span>
          <h1 style={{ marginTop: '0.5rem' }}>AI Agent Prompt Library</h1>
          <p style={{ marginBottom: 0 }}>
            Every Master Prompt from Chapters 1–16 of <em>The AI-Native Startup</em>, optionally pre-populated with your active workspace context. Never paste confidential customer secrets into unauthorized tools.
          </p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={downloadAllPrompts}>
          <Download size={14} /> Export All 16 Prompts (.md)
        </button>
      </div>

      <div className="panel-subtle" style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        <input
          type="text"
          className="input"
          style={{ flex: 1, minWidth: '240px' }}
          placeholder="Search prompts by topic, role, or chapter..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.86rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={useWorkspaceFill}
            onChange={() => setUseWorkspaceFill((v) => !v)}
          />
          Auto-populate brackets from <strong>{activeWorkspace.startup.name}</strong>
        </label>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {filtered.map((ch) => {
          const text = formatPrompt(ch.masterPrompt);
          return (
            <div key={ch.number} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.65rem' }}>
                <div>
                  <span className="badge badge-teal">Chapter {ch.number}</span>{' '}
                  <strong style={{ fontSize: '1.05rem', marginLeft: '0.35rem' }}>{ch.masterPromptTitle}</strong>
                </div>
                <div className="btn-row">
                  <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate(`/chapters/${ch.number}`)}>
                    Open Chapter
                  </button>
                  <button type="button" className="btn btn-sm btn-primary" onClick={() => copyText(ch.number, text)}>
                    {copiedId === ch.number ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                    {copiedId === ch.number ? 'Copied!' : 'Copy Prompt'}
                  </button>
                </div>
              </div>
              <pre className="prompt-box">{text}</pre>
              <div style={{ marginTop: '0.65rem', fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>
                <strong>Critical Reviewer Check:</strong> {ch.criticalReviewPrompt}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
