import React, { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Copy,
  ExternalLink,
  Printer,
  Shield,
  Users,
} from 'lucide-react';
import {
  AUTHOR_PROFILE,
  CHAPTERS,
  FUNDAMENTAL_PRINCIPLES,
  MOTIVATIONAL_STATEMENTS,
} from '../data/chapters';
import { useWorkspace } from '../context/WorkspaceContext';
import { generateWeeklyAccountabilitySummary, printDocument } from '../utils/exporters';

interface NavProps {
  onNavigate: (path: string) => void;
}

/* ============================================================================
 * ABOUT THE BOOK PAGE
 * ============================================================================ */
export const AboutBookPage: React.FC<NavProps> = ({ onNavigate }) => {
  return (
    <div className="container section">
      <div className="grid grid-sidebar" style={{ marginBottom: '2.5rem' }}>
        <div>
          <div className="card" style={{ padding: '0.75rem' }}>
            <img src="./images/book-cover.jpg" alt="The AI-Native Startup book cover" style={{ borderRadius: 'var(--radius-sm)' }} />
          </div>
          <div className="panel-subtle" style={{ marginTop: '1rem', fontSize: '0.84rem' }}>
            <strong>Central Question:</strong> How can a small team of exceptional individuals, working with increasingly capable AI agents, build a sustainable, profitable, continuously improving company?
          </div>
        </div>

        <div>
          <span className="badge badge-teal">PREFACE &amp; LIVING BOOK PHILOSOPHY</span>
          <h1 style={{ marginTop: '0.5rem' }}>The AI-Native Startup: From Curiosity to Company</h1>
          <p style={{ fontSize: '1.05rem' }}>
            What would you build if the distance between an idea in your head and the ability to bring that idea to life were dramatically reduced?
          </p>
          <p>
            For much of the history of entrepreneurship, bringing an ambitious idea to market required specialized departments, significant outside capital, and years of build time. Today, a curious individual with domain insight and capable AI agents can investigate problems, prototype with synthetic data, and test customer willingness to pay in days.
          </p>
          <p>
            Yet building software faster is not the same as building a durable company. When many people can generate prototypes quickly, the founders who win are those who understand real human problems, validate behavioral demand, build trustworthy systems, establish repeatable distribution, and maintain profitable unit economics.
          </p>

          <div className="callout callout-amber">
            <div className="callout-title">What This Book Deliberately Does NOT Focus On</div>
            <p style={{ marginBottom: 0, fontSize: '0.88rem' }}>
              This is not a book about raising venture capital, perfecting pitch decks, or chasing paper valuations. It prioritizes genuine customer value, earned revenue, sustainable unit economics, founder independence, and reinvesting profits.
            </p>
          </div>

          <div className="btn-row" style={{ marginTop: '1.25rem' }}>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('/chapters/1')}>
              Begin Chapter 1 <ArrowRight size={15} />
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => onNavigate('/challenge')}>
              Start 90-Day Plan
            </button>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2>Complete 16-Chapter Live-Book Reference Index</h2>
        <div className="table-wrap" style={{ marginTop: '1rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Ch.</th>
                <th>Title</th>
                <th>When to Return</th>
                <th>Interactive Workshop</th>
              </tr>
            </thead>
            <tbody>
              {CHAPTERS.map((ch) => (
                <tr key={ch.number}>
                  <td className="mono"><strong>{ch.number}</strong></td>
                  <td>
                    <a
                      href={`#/chapters/${ch.number}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/chapters/${ch.number}`);
                      }}
                    >
                      <strong>{ch.title}</strong>
                    </a>
                  </td>
                  <td style={{ fontSize: '0.84rem' }}>{ch.subtitle}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      onClick={() => onNavigate(`/chapters/${ch.number}`)}
                    >
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3>Ten Fundamental Principles</h3>
          <ul style={{ paddingLeft: '1.15rem', fontSize: '0.88rem' }}>
            {FUNDAMENTAL_PRINCIPLES.map((p) => (
              <li key={p.principle} style={{ marginBottom: '0.45rem' }}>
                <strong>{p.principle}:</strong> {p.philosophy}
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Original Philosophy Statements</h3>
          <p style={{ fontSize: '0.84rem' }}>
            Original guiding statements from Satya Gunampalli&apos;s operating philosophy:
          </p>
          <ul style={{ paddingLeft: '1.15rem', fontSize: '0.88rem' }}>
            {MOTIVATIONAL_STATEMENTS.map((s, idx) => (
              <li key={idx} style={{ marginBottom: '0.42rem', fontStyle: 'italic' }}>
                &ldquo;{s}&rdquo;
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * ABOUT THE AUTHOR PAGE
 * ============================================================================ */
export const AboutAuthorPage: React.FC<NavProps> = ({ onNavigate }) => {
  return (
    <div className="container section">
      <div className="grid grid-sidebar" style={{ marginBottom: '2.5rem' }}>
        <div>
          <div className="card" style={{ padding: '0.75rem' }}>
            <img
              src={AUTHOR_PROFILE.photoUrl}
              alt="Portrait of author Satya Gunampalli"
              style={{ borderRadius: 'var(--radius-sm)', width: '100%' }}
            />
          </div>
          <div className="card" style={{ marginTop: '1rem' }}>
            <h4>Official Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              {AUTHOR_PROFILE.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', fontWeight: 600 }}
                >
                  {link.label} <ExternalLink size={13} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div>
          <span className="badge badge-teal">ABOUT THE AUTHOR</span>
          <h1 style={{ marginTop: '0.5rem' }}>{AUTHOR_PROFILE.name}</h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--accent-teal)', fontWeight: 600 }}>
            {AUTHOR_PROFILE.role}
          </p>
          {AUTHOR_PROFILE.bioParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
          <div className="author-statement">
            <blockquote>&ldquo;{AUTHOR_PROFILE.coreMessage}&rdquo;</blockquote>
            <cite>— Satya Gunampalli</cite>
          </div>
          <div className="btn-row">
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('/chapters')}>
              Explore All 16 Chapters
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => onNavigate('/workspace/dashboard')}>
              Open Startup OS Workspace
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Living Books &amp; Executive Playbooks by Satya Gunampalli</h2>
        <div className="grid grid-3" style={{ marginTop: '1rem' }}>
          {AUTHOR_PROFILE.booksAndPlaybooks.map((book) => (
            <div key={book.title} className="panel-subtle">
              <h4 style={{ marginBottom: '0.35rem' }}>{book.title}</h4>
              <p style={{ fontSize: '0.84rem', marginBottom: 0 }}>{book.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * FOUNDER RESOURCES PAGE
 * ============================================================================ */
export const FounderResourcesPage: React.FC<NavProps> = ({ onNavigate }) => {
  const { activeWorkspace, updateWorkspace, toggleBookmark } = useWorkspace();
  const [copiedSummary, setCopiedSummary] = useState(false);

  const summaryText = generateWeeklyAccountabilitySummary(activeWorkspace);

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // clipboard fallback
    }
  };

  return (
    <div className="container section">
      <span className="badge badge-teal">FOUNDER RESOURCES &amp; ACCOUNTABILITY</span>
      <h1 style={{ marginTop: '0.5rem' }}>Resources, Walkthroughs &amp; Accountability</h1>
      <p style={{ maxWidth: '68ch', marginBottom: '2rem' }}>
        Turn reading into a sustainable weekly habit, manage your bookmarks, share voluntary accountability updates, and keep private startup data under your control.
      </p>

      <div className="grid grid-2" style={{ marginBottom: '2rem' }}>
        {/* First Session Walkthrough */}
        <div className="card">
          <h3>6-Step First-Session Walkthrough (Conclusion)</h3>
          <ol style={{ paddingLeft: '1.25rem', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
            <li style={{ marginBottom: '0.5rem' }}><strong>Establish your starting point:</strong> Complete your Founder Assessment and weekly hour budget in <a href="#/journey" onClick={(e) => { e.preventDefault(); onNavigate('/journey'); }}>Founder Journey</a>.</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>Choose one opportunity:</strong> Compare 2–3 problems in <a href="#/workspace/ideas" onClick={(e) => { e.preventDefault(); onNavigate('/workspace/ideas'); }}>My Ideas</a> and label every unverified belief as an assumption.</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>Design your first real-world test:</strong> Define who you will speak with, what you want to learn, and what would change your mind.</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>Enlist AI responsibly:</strong> Copy a Master Prompt from the <a href="#/prompts" onClick={(e) => { e.preventDefault(); onNavigate('/prompts'); }}>Prompt Library</a> into an authorized assistant and verify every claim yourself.</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>Save your commitment:</strong> Record owner, hypothesis, and review date in your workspace and export a JSON backup.</li>
            <li><strong>Leave the website and act:</strong> Conduct the real customer conversation, then bring the verified evidence back.</li>
          </ol>
          <button type="button" className="btn btn-secondary btn-sm" onClick={printDocument}>
            <Printer size={14} /> Print Reference Sheet (PDF)
          </button>
        </div>

        {/* Accountability Partner System */}
        <div className="card">
          <h3><Users size={18} style={{ verticalAlign: 'text-bottom' }} /> Voluntary Accountability Partner</h3>
          <p style={{ fontSize: '0.85rem' }}>
            Nominate a trusted mentor, co-founder, or peer (with their explicit consent) to receive a concise Friday check-in summary. Reminders are strictly opt-in — never manipulative streaks.
          </p>
          <div className="grid grid-2">
            <div className="field">
              <label>Partner Name</label>
              <input
                className="input"
                value={activeWorkspace.actions.accountabilityPartnerName}
                onChange={(e) =>
                  updateWorkspace((p) => ({
                    ...p,
                    actions: { ...p.actions, accountabilityPartnerName: e.target.value },
                  }))
                }
                placeholder="e.g., Mentor or Co-founder"
              />
            </div>
            <div className="field">
              <label>Contact Note / Email (Local Only)</label>
              <input
                className="input"
                value={activeWorkspace.actions.accountabilityPartnerEmail}
                onChange={(e) =>
                  updateWorkspace((p) => ({
                    ...p,
                    actions: { ...p.actions, accountabilityPartnerEmail: e.target.value },
                  }))
                }
                placeholder="Stored only in browser"
              />
            </div>
          </div>
          <label className="checklist-item" style={{ marginBottom: '0.85rem' }}>
            <input
              type="checkbox"
              checked={activeWorkspace.actions.remindersOptIn}
              onChange={() =>
                updateWorkspace((p) => ({
                  ...p,
                  actions: { ...p.actions, remindersOptIn: !p.actions.remindersOptIn },
                }))
              }
            />
            <span style={{ fontSize: '0.83rem' }}>
              Opt-in to gentle weekly Friday review reminder banner (off by default; zero pressure streaks).
            </span>
          </label>
          <div className="prompt-box" style={{ maxHeight: '190px', marginBottom: '0.75rem' }}>
            {summaryText}
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={copySummary}>
            {copiedSummary ? <CheckCircle2 size={14} /> : <Copy size={14} />}
            {copiedSummary ? 'Weekly Summary Copied!' : 'Copy Shareable Weekly Update'}
          </button>
        </div>
      </div>

      <div className="grid grid-2">
        {/* Bookmarks */}
        <div className="card">
          <h3><Bookmark size={18} style={{ verticalAlign: 'text-bottom' }} /> Your Bookmarked Chapters ({activeWorkspace.actions.bookmarks.length})</h3>
          {activeWorkspace.actions.bookmarks.length === 0 ? (
            <p style={{ fontSize: '0.86rem' }}>No chapters bookmarked yet. Click Bookmark on any chapter to save it here.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {activeWorkspace.actions.bookmarks.map((bm) => {
                const num = Number(bm.replace('ch-', ''));
                const ch = CHAPTERS.find((c) => c.number === num);
                if (!ch) return null;
                return (
                  <div key={bm} className="panel-subtle" style={{ padding: '0.65rem 0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <a
                      href={`#/chapters/${ch.number}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/chapters/${ch.number}`);
                      }}
                    >
                      <strong>Ch. {ch.number}:</strong> {ch.title}
                    </a>
                    <button type="button" className="btn btn-sm btn-ghost" onClick={() => toggleBookmark(bm)}>
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Privacy & Data Handling */}
        <div className="card">
          <h3><Shield size={18} style={{ verticalAlign: 'text-bottom' }} /> Privacy, Security &amp; Local Storage Notice</h3>
          <p style={{ fontSize: '0.86rem' }}>
            Consistent with the Conclusion of <em>The AI-Native Startup</em>:
          </p>
          <ul style={{ paddingLeft: '1.15rem', fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
            <li>All private workspace data is stored strictly locally in your browser&apos;s <code>localStorage</code> and isolated per workspace ID.</li>
            <li>No startup data, interview notes, or financial figures are transmitted to external servers or third-party AI APIs.</li>
            <li>Do not enter raw customer credentials, restricted PII, or secret keys into browser forms; use anonymized or synthetic inputs when testing public tools.</li>
            <li>Export regular JSON backups from <strong>Workspace → My Startup</strong> to maintain your own durable archive.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
