import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Copy,
  FileText,
  Sparkles,
} from 'lucide-react';
import { BOOK_PARTS, CHAPTERS } from '../data/chapters';
import { STARTUP_TEMPLATES } from '../data/templates';
import { useWorkspace } from '../context/WorkspaceContext';
import { ChapterWorkshopRouter } from '../components/ChapterWorkshopRouter';

/* ============================================================================
 * EXPLORE THE 16 CHAPTERS PAGE
 * ============================================================================ */
export const ExploreChaptersPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const { activeWorkspace, toggleBookmark } = useWorkspace();
  const [partFilter, setPartFilter] = useState<number>(0);

  const visibleParts = partFilter === 0 ? BOOK_PARTS : BOOK_PARTS.filter((p) => p.number === partFilter);

  return (
    <div className="container section">
      <div style={{ maxWidth: '70ch', marginBottom: '1.5rem' }}>
        <span className="badge badge-teal">16 INTERACTIVE CHAPTER EXPERIENCES</span>
        <h1 style={{ marginTop: '0.5rem' }}>Explore the Chapters</h1>
        <p>
          Every chapter combines conceptual mastery, authentic diagrams, FlowPilot AI&apos;s fictional case study, a live connected workshop, reusable templates, verbatim Master Prompts, real-world actions, and reflection questions.
        </p>
      </div>

      <div className="btn-row" style={{ marginBottom: '2rem' }}>
        <button
          type="button"
          className={`btn btn-sm ${partFilter === 0 ? 'btn-navy' : 'btn-secondary'}`}
          onClick={() => setPartFilter(0)}
        >
          All 5 Parts (16 Chapters)
        </button>
        {BOOK_PARTS.map((p) => (
          <button
            key={p.number}
            type="button"
            className={`btn btn-sm ${partFilter === p.number ? 'btn-navy' : 'btn-secondary'}`}
            onClick={() => setPartFilter(p.number)}
          >
            Part {p.number} (Ch. {p.chapters[0]}–{p.chapters[p.chapters.length - 1]})
          </button>
        ))}
      </div>

      {visibleParts.map((part) => {
        const partChapters = CHAPTERS.filter((c) => c.partNumber === part.number);
        return (
          <div key={part.number} style={{ marginBottom: '2.5rem' }}>
            <div style={{ marginBottom: '1rem' }}>
              <h2 style={{ marginBottom: '0.2rem' }}>{part.title}</h2>
              <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>
                <strong>Reader Outcome:</strong> {part.outcome}
              </p>
            </div>
            <div className="grid grid-3">
              {partChapters.map((ch) => {
                const bmKey = `ch-${ch.number}`;
                const isBookmarked = activeWorkspace.actions.bookmarks.includes(bmKey);
                const doneCount = ch.founderActions.filter(
                  (_, i) => activeWorkspace.actions.completedChapterActions[`ch${ch.number}-${i}`]
                ).length;

                return (
                  <div key={ch.number} className="card card-interactive" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span className="badge badge-teal">Chapter {ch.number}</span>
                        <button
                          type="button"
                          className="btn btn-ghost btn-icon"
                          aria-label={`Bookmark Chapter ${ch.number}`}
                          onClick={() => toggleBookmark(bmKey)}
                        >
                          <Bookmark
                            size={16}
                            fill={isBookmarked ? 'var(--accent-teal)' : 'none'}
                            color={isBookmarked ? 'var(--accent-teal)' : 'var(--ink-muted)'}
                          />
                        </button>
                      </div>
                      <h3 style={{ fontSize: '1.15rem', marginBottom: '0.4rem' }}>{ch.title}</h3>
                      <p style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>{ch.subtitle}</p>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginBottom: '0.75rem' }}>
                        <strong>Workshop:</strong> {ch.workshopTitle}
                      </div>
                    </div>

                    <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                        Actions: {doneCount}/{ch.founderActions.length}
                      </span>
                      <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={() => onNavigate(`/chapters/${ch.number}`)}
                      >
                        Enter Chapter <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ============================================================================
 * SINGLE CHAPTER EXPERIENCE (ALL 10 REQUIRED ELEMENTS PER CHAPTER)
 * ============================================================================ */
export const ChapterDetailPage: React.FC<{
  chapterNumber: number;
  onNavigate: (path: string) => void;
}> = ({ chapterNumber, onNavigate }) => {
  const { activeWorkspace, updateWorkspace, toggleBookmark, toggleChapterAction } = useWorkspace();
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [autoFillPrompt, setAutoFillPrompt] = useState(true);
  const [reflectionText, setReflectionText] = useState('');
  const [savedReflection, setSavedReflection] = useState(false);

  const chapter = CHAPTERS.find((c) => c.number === chapterNumber) || CHAPTERS[0];
  const bmKey = `ch-${chapter.number}`;
  const isBookmarked = activeWorkspace.actions.bookmarks.includes(bmKey);

  const personalizedPrompt = autoFillPrompt
    ? chapter.masterPrompt
        .replace(/\[company\]/gi, activeWorkspace.startup.name)
        .replace(/\[segment\]|\[potential customer segment\]|\[target segment\]/gi, activeWorkspace.startup.segment)
        .replace(/\[problem or idea\]|\[describe it\]|\[description\]/gi, activeWorkspace.startup.problemStatement)
        .replace(/\[stage\]/gi, activeWorkspace.startup.stage)
    : chapter.masterPrompt;

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(personalizedPrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      // ignore
    }
  };

  const saveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionText.trim()) return;
    updateWorkspace((prev) => ({
      ...prev,
      founderProfile: {
        ...prev.founderProfile,
        journalEntries: [
          {
            id: `j-${Date.now()}`,
            date: new Date().toISOString().slice(0, 10),
            prompt: `Chapter ${chapter.number}: ${chapter.title}`,
            entry: reflectionText.trim(),
          },
          ...prev.founderProfile.journalEntries,
        ],
      },
    }));
    setReflectionText('');
    setSavedReflection(true);
    setTimeout(() => setSavedReflection(false), 2500);
  };

  const relatedTemplates = STARTUP_TEMPLATES.filter((t) => chapter.templateIds.includes(t.id));

  return (
    <div className="container section">
      {/* Breadcrumb & Nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate('/chapters')}>
          <ArrowLeft size={14} /> All 16 Chapters
        </button>
        <div className="btn-row">
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => toggleBookmark(bmKey)}
          >
            <Bookmark size={14} fill={isBookmarked ? 'var(--accent-teal)' : 'none'} />
            {isBookmarked ? 'Bookmarked' : 'Bookmark Chapter'}
          </button>
          {chapter.number > 1 && (
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate(`/chapters/${chapter.number - 1}`)}>
              <ArrowLeft size={14} /> Ch. {chapter.number - 1}
            </button>
          )}
          {chapter.number < 16 && (
            <button type="button" className="btn btn-sm btn-primary" onClick={() => onNavigate(`/chapters/${chapter.number + 1}`)}>
              Ch. {chapter.number + 1} <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Chapter Header */}
      <div style={{ marginBottom: '2rem' }}>
        <span className="badge badge-teal">
          {chapter.partTitle} • Chapter {chapter.number} of 16
        </span>
        <h1 style={{ marginTop: '0.55rem' }}>{chapter.title}</h1>
        <p style={{ fontSize: '1.12rem', maxWidth: '72ch' }}>{chapter.subtitle}</p>
        <div className="author-statement">
          <blockquote>&ldquo;{chapter.authorQuote}&rdquo;</blockquote>
          <cite>— Satya Gunampalli, Chapter {chapter.number}</cite>
        </div>
      </div>

      <div className="grid-chapter">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', minWidth: 0 }}>
          {/* 1. Key Concept & 2. Why It Matters */}
          <section className="card">
            <span className="badge badge-neutral">1 &amp; 2 • KEY CONCEPT &amp; WHY IT MATTERS</span>
            <h2 style={{ marginTop: '0.5rem' }}>Core Thesis</h2>
            <p style={{ fontStyle: 'italic', color: 'var(--ink-primary)' }}>{chapter.openingHook}</p>
            <p><strong>Key Concept:</strong> {chapter.keyConcept}</p>
            <p><strong>Why It Matters:</strong> {chapter.whyItMatters}</p>

            <h4 style={{ marginTop: '1.15rem' }}>Traditional vs. AI-Native Approach</h4>
            <div className="table-wrap" style={{ marginTop: '0.5rem' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Dimension</th>
                    <th>Traditional Startup</th>
                    <th>AI-Native Startup</th>
                  </tr>
                </thead>
                <tbody>
                  {chapter.traditionalVsAiNative.map((row) => (
                    <tr key={row.dimension}>
                      <td><strong>{row.dimension}</strong></td>
                      <td>{row.traditional}</td>
                      <td style={{ color: 'var(--ink-primary)' }}>{row.aiNative}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Visual Framework & Authentic Book Diagrams */}
          <section className="card">
            <span className="badge badge-neutral">3 • VISUAL FRAMEWORK &amp; BOOK DIAGRAMS</span>
            <h2 style={{ marginTop: '0.5rem' }}>{chapter.visualFrameworkTitle}</h2>
            <div className="grid grid-2" style={{ marginTop: '0.75rem', marginBottom: '1rem' }}>
              {chapter.visualFrameworkSteps.map((st, idx) => (
                <div key={st.label} className="panel-subtle" style={{ padding: '0.9rem' }}>
                  <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-teal)', fontWeight: 700 }}>
                    STEP 0{idx + 1}
                  </div>
                  <h4 style={{ marginTop: '0.2rem', marginBottom: '0.25rem' }}>{st.label}</h4>
                  <p style={{ marginBottom: 0, fontSize: '0.84rem' }}>{st.detail}</p>
                </div>
              ))}
            </div>

            {chapter.diagrams.length > 0 && (
              <div className="grid grid-2">
                {chapter.diagrams.slice(0, 2).map((diag) => (
                  <figure key={diag.src} className="diagram-frame" style={{ margin: 0 }}>
                    <img src={diag.src} alt={diag.caption} loading="lazy" />
                    <figcaption>{diag.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </section>

          {/* 4. Practical Example (FlowPilot AI — Explicitly Fictional) */}
          <section className="card">
            <div className="btn-row" style={{ marginBottom: '0.5rem' }}>
              <span className="badge badge-neutral">4 • PRACTICAL EXAMPLE</span>
              <span className="badge badge-amber">FICTIONAL CASE STUDY — FLOWPILOT AI</span>
            </div>
            <h2>{chapter.practicalExample.title}</h2>
            <p>{chapter.practicalExample.narrative}</p>
            <div className="panel-subtle" style={{ marginBottom: '0.85rem' }}>
              <h4 style={{ marginBottom: '0.4rem' }}>Key Illustrative Signals &amp; Numbers</h4>
              <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.86rem' }}>
                {chapter.practicalExample.keyNumbers.map((num, idx) => (
                  <li key={idx} style={{ marginBottom: '0.25rem' }}>{num}</li>
                ))}
              </ul>
            </div>
            <div className="callout" style={{ marginBottom: 0 }}>
              <div className="callout-title">Founder Decision</div>
              <p style={{ marginBottom: 0, fontSize: '0.86rem' }}>{chapter.practicalExample.decision}</p>
            </div>
          </section>

          {/* 5. Interactive Chapter Workshop */}
          <section className="card" id="chapter-workshop">
            <span className="badge badge-teal">5 • INTERACTIVE CHAPTER WORKSHOP (SAVES TO WORKSPACE)</span>
            <h2 style={{ marginTop: '0.5rem' }}>{chapter.workshopTitle}</h2>
            <p>{chapter.workshopDescription}</p>
            <ChapterWorkshopRouter chapterNumber={chapter.number} />
          </section>

          {/* 7. AI Agent Master Prompt */}
          <section className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="badge badge-teal">7 • AI AGENT MASTER PROMPT</span>
              <div className="btn-row">
                <label style={{ fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={autoFillPrompt}
                    onChange={() => setAutoFillPrompt((v) => !v)}
                  />
                  Auto-fill from {activeWorkspace.startup.name}
                </label>
                <button type="button" className="btn btn-sm btn-primary" onClick={copyPrompt}>
                  {copiedPrompt ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                  {copiedPrompt ? 'Copied!' : 'Copy Prompt'}
                </button>
              </div>
            </div>
            <h3 style={{ marginTop: '0.5rem' }}>{chapter.masterPromptTitle}</h3>
            <p style={{ fontSize: '0.82rem' }}>
              Copy into an AI assistant you are authorized to use. Supply only approved context; treat output as a draft to verify personally.
            </p>
            <pre className="prompt-box">{personalizedPrompt}</pre>
            <div className="callout callout-amber" style={{ marginTop: '0.85rem', marginBottom: 0 }}>
              <div className="callout-title"><Sparkles size={14} /> Critical Review Prompt</div>
              <p style={{ marginBottom: 0, fontSize: '0.84rem' }}>{chapter.criticalReviewPrompt}</p>
            </div>
          </section>

          {/* 10. Reflection Questions */}
          <section className="card">
            <span className="badge badge-neutral">10 • REFLECTION QUESTIONS</span>
            <h3 style={{ marginTop: '0.5rem' }}>Turn Insight Into Personal Judgment</h3>
            <ul style={{ paddingLeft: '1.2rem', fontSize: '0.9rem' }}>
              {chapter.reflectionQuestions.map((q, idx) => (
                <li key={idx} style={{ marginBottom: '0.45rem' }}>{q}</li>
              ))}
            </ul>
            <form onSubmit={saveReflection} style={{ marginTop: '0.85rem' }}>
              <div className="field">
                <label>Save Reflection Note Directly to Your Founder Journal</label>
                <textarea
                  className="textarea"
                  value={reflectionText}
                  onChange={(e) => setReflectionText(e.target.value)}
                  placeholder="Write your honest reflection or decision triggered by this chapter..."
                />
              </div>
              <div className="btn-row">
                <button type="submit" className="btn btn-primary btn-sm">
                  Save to Founder Journal
                </button>
                {savedReflection && (
                  <span className="badge badge-forest">Saved to My Founder Profile!</span>
                )}
              </div>
            </form>
          </section>
        </div>

        {/* Right Sticky Action & Evidence Rail (Elements 6, 8, 9) */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'sticky', top: '84px' }}>
          {/* 8. Real-World Founder Actions */}
          <div className="card">
            <span className="badge badge-teal">8 • REAL-WORLD ACTIONS</span>
            <h4 style={{ marginTop: '0.5rem' }}>Leave This Session With Action</h4>
            <ul className="checklist" style={{ marginTop: '0.6rem' }}>
              {chapter.founderActions.map((act, idx) => {
                const key = `ch${chapter.number}-${idx}`;
                const checked = !!activeWorkspace.actions.completedChapterActions[key];
                return (
                  <li key={key} className={`checklist-item ${checked ? 'checked' : ''}`}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleChapterAction(key)}
                    />
                    <span style={{ fontSize: '0.82rem' }}>{act}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* 9. Stage-Exit Evidence Required */}
          <div className="card">
            <span className="badge badge-amber">9 • EVIDENCE REQUIRED</span>
            <h4 style={{ marginTop: '0.5rem' }}>Before Progressing</h4>
            <ul style={{ paddingLeft: '1.1rem', margin: '0.5rem 0 0', fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>
              {chapter.evidenceRequired.map((ev, idx) => (
                <li key={idx} style={{ marginBottom: '0.4rem' }}>{ev}</li>
              ))}
            </ul>
          </div>

          {/* 6. Reusable Templates */}
          <div className="card">
            <span className="badge badge-neutral">6 • REUSABLE TEMPLATES</span>
            <h4 style={{ marginTop: '0.5rem' }}>Companion Artifacts</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '0.6rem' }}>
              {relatedTemplates.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  className="btn btn-sm btn-secondary"
                  style={{ justifyContent: 'flex-start' }}
                  onClick={() => onNavigate(`/toolkit?template=${tpl.id}`)}
                >
                  <FileText size={14} /> {tpl.title}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
