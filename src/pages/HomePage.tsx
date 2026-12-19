import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Play,
  Sliders,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  BOOK_PARTS,
  CONTINUOUS_CYCLE,
  FUNDAMENTAL_PRINCIPLES,
  PERSONA_JOURNEYS,
} from '../data/chapters';
import { useWorkspace } from '../context/WorkspaceContext';
import { ThreeFlywheelsVisual } from '../components/ThreeFlywheelsVisual';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenChief: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenChief }) => {
  const { switchWorkspace, workspaces } = useWorkspace();
  const personalWs = workspaces.find((w) => !w.meta.isDemo);

  return (
    <div>
      {/* Editorial Hero */}
      <section className="hero-editorial">
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">
              Living Startup Operating System • By Satya Gunampalli
            </div>
            <h1>The AI-Native Startup</h1>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.38rem',
                color: 'var(--accent-teal)',
                marginBottom: '1rem',
                fontWeight: 500,
              }}
            >
              From Curiosity to Company
            </p>
            <p className="hero-lead">
              A living operating system that helps high-agency individuals and small founding teams turn real customer problems into profitable, continuously improving businesses — directing AI agents without surrendering human judgment, customer trust, or economic discipline.
            </p>

            <div className="btn-row" style={{ marginBottom: '1.5rem' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('/journey')}
              >
                <Compass size={16} /> Start Personalized Journey
              </button>
              <button
                type="button"
                className="btn btn-navy"
                onClick={() => {
                  switchWorkspace('demo-flowpilot');
                  onNavigate('/workspace/dashboard');
                }}
              >
                <Play size={15} /> Explore FlowPilot AI Demo
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  if (personalWs) switchWorkspace(personalWs.meta.id);
                  onNavigate('/challenge');
                }}
              >
                <Target size={15} /> 90-Day Challenge
              </button>
            </div>

            <div className="author-statement" style={{ margin: '1rem 0 0' }}>
              <blockquote>
                &ldquo;Curiosity becomes valuable when it leads to action. Be curious. Take responsibility. Build something useful. Learn from the result. Keep improving.&rdquo;
              </blockquote>
              <cite>— Satya Gunampalli, The AI-Native Startup</cite>
            </div>
          </div>

          <div>
            <div className="hero-art-frame">
              <img
                src="./images/hero-flywheels.jpg"
                alt="Editorial architectural illustration of three interlocking flywheels representing Humans, AI Agents, and Organization around Customer Value"
              />
              <div className="hero-art-caption">
                <span>16 Chapters • 55 Templates • 16 Workshops • Connected Workspace</span>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={onOpenChief}
                >
                  <Sparkles size={13} /> Ask Chief of Staff
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Continuous Improvement Cycle */}
      <section className="section-sm section-alt">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 0 }}>
              Core Operating Philosophy: The Continuous Learning Loop
            </h2>
            <span className="badge badge-teal">Measure action &amp; learning — not pages read</span>
          </div>
          <div className="cycle-strip">
            {CONTINUOUS_CYCLE.map((item, idx) => (
              <React.Fragment key={item.step}>
                <div className="cycle-node" title={item.detail}>
                  <span style={{ color: 'var(--accent-teal)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                    0{idx + 1}
                  </span>
                  <span>{item.step}</span>
                </div>
                {idx < CONTINUOUS_CYCLE.length - 1 && (
                  <ArrowRight size={14} color="var(--ink-muted)" aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Three Interconnected Flywheels */}
      <section className="section">
        <div className="container">
          <ThreeFlywheelsVisual
            onLogReview={() => onNavigate('/workspace/reviews')}
          />
        </div>
      </section>

      {/* Personalized Journeys for 10 Target Audiences */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ maxWidth: '68ch', marginBottom: '1.75rem' }}>
            <span className="badge badge-teal">10 FOUNDER PATHWAYS</span>
            <h2 style={{ marginTop: '0.5rem' }}>Start Exactly Where You Are Today</h2>
            <p>
              You do not need an MBA, venture funding, or prior startup credentials. Choose the situation that best matches your current reality to get a tailored set of chapters, tools, and first actions.
            </p>
          </div>
          <div className="grid grid-3">
            {PERSONA_JOURNEYS.slice(0, 9).map((p) => (
              <div key={p.id} className="card card-interactive" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h4 style={{ marginBottom: '0.35rem' }}>{p.title}</h4>
                  <p style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>{p.description}</p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', paddingTop: '0.65rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    Ch. {p.recommendedChapters.join(', ')}
                  </span>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() => onNavigate(`/journey?persona=${p.id}`)}
                  >
                    Launch Path <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }} className="card">
            <div>
              <h4 style={{ marginBottom: '0.2rem' }}>{PERSONA_JOURNEYS[9].title}</h4>
              <p style={{ marginBottom: 0, fontSize: '0.86rem' }}>{PERSONA_JOURNEYS[9].description}</p>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate('/journey?persona=mentor_educator')}
            >
              Open Educator / Mentor Path <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </section>

      {/* Book Cover + 5 Parts Architecture */}
      <section className="section">
        <div className="container">
          <div className="grid grid-sidebar" style={{ alignItems: 'center' }}>
            <div>
              <div className="card" style={{ padding: '0.75rem' }}>
                <img
                  src="./images/book-cover.jpg"
                  alt="Hardcover book cover of The AI-Native Startup: From Curiosity to Company by Satya Gunampalli"
                  style={{ borderRadius: 'var(--radius-sm)' }}
                />
              </div>
              <div className="btn-row" style={{ marginTop: '0.85rem' }}>
                <button type="button" className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => onNavigate('/chapters')}>
                  <BookOpen size={14} /> Explore 16 Chapters
                </button>
                <button type="button" className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => onNavigate('/about-book')}>
                  Read Preface
                </button>
              </div>
            </div>

            <div>
              <span className="badge badge-teal">5 PARTS • 16 INTERACTIVE CHAPTERS</span>
              <h2 style={{ marginTop: '0.5rem' }}>Every Chapter Turns Insight Into Action</h2>
              <p>
                Each chapter delivers 10 structured components: key concept, why it matters, visual framework &amp; book diagrams, FlowPilot AI case study, a dedicated interactive workshop, reusable templates, verbatim AI Master Prompts, real-world actions, stage-exit evidence, and reflection prompts.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {BOOK_PARTS.map((part) => (
                  <div key={part.number} className="panel-subtle" style={{ padding: '0.9rem 1.1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: '1 1 260px', minWidth: 0 }}>
                      <strong style={{ color: 'var(--ink-primary)' }}>{part.title}</strong>
                      <div style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)', marginTop: '0.15rem' }}>{part.outcome}</div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      style={{ flexShrink: 0, whiteSpace: 'nowrap' }}
                      onClick={() => onNavigate(`/chapters/${part.chapters[0]}`)}
                    >
                      Ch. {part.chapters[0]}–{part.chapters[part.chapters.length - 1]} <ArrowRight size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Operating Tools Strip */}
      <section className="section section-alt">
        <div className="container">
          <div className="grid grid-4">
            <div className="card">
              <Briefcase size={22} color="var(--accent-teal)" />
              <h4 style={{ marginTop: '0.65rem' }}>16-Module Connected Workspace</h4>
              <p style={{ fontSize: '0.84rem' }}>
                Ideas feed discovery, discovery shapes PRDs, sales tracks actual cash, and every module feeds your Health Dashboard.
              </p>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate('/workspace/dashboard')}>
                Open Workspace
              </button>
            </div>
            <div className="card">
              <BookOpen size={22} color="var(--accent-teal)" />
              <h4 style={{ marginTop: '0.65rem' }}>55 Reusable Templates</h4>
              <p style={{ fontSize: '0.84rem' }}>
                All 12 startup categories with editable fields, FlowPilot fictional examples, AI prompts, and MD/CSV/JSON/PDF export.
              </p>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate('/toolkit')}>
                Browse Toolkit
              </button>
            </div>
            <div className="card">
              <Sliders size={22} color="var(--accent-teal)" />
              <h4 style={{ marginTop: '0.65rem' }}>Startup Simulator</h4>
              <p style={{ fontSize: '0.84rem' }}>
                Stress-test Downside, Base &amp; Upside economics across 11 levers plus 5 interactive strategic trade-off challenges.
              </p>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate('/simulator')}>
                Run Simulator
              </button>
            </div>
            <div className="card">
              <Target size={22} color="var(--accent-teal)" />
              <h4 style={{ marginTop: '0.65rem' }}>90-Day Execution Challenge</h4>
              <p style={{ fontSize: '0.84rem' }}>
                Discover (1–30), Build &amp; Validate (31–60), Sell &amp; Learn (61–90), and an honest Continue/Revise/Pause/Stop review.
              </p>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate('/challenge')}>
                Start Challenge
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Fundamental Principles */}
      <section className="section">
        <div className="container">
          <h2>Ten Principles That Outlast Any Single AI Model</h2>
          <p style={{ maxWidth: '68ch', marginBottom: '1.5rem' }}>
            Customer value, earned revenue, sustainable unit economics, and founder independence — not fundraising hype.
          </p>
          <div className="grid grid-2">
            {FUNDAMENTAL_PRINCIPLES.map((item, idx) => (
              <div key={item.principle} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <CheckCircle2 size={18} color="var(--accent-teal)" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                <div>
                  <strong style={{ color: 'var(--ink-primary)' }}>{idx + 1}. {item.principle}:</strong>{' '}
                  <span style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>{item.philosophy}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
