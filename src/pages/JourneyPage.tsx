import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Target } from 'lucide-react';
import { CHAPTERS, PERSONA_JOURNEYS } from '../data/chapters';
import { useWorkspace } from '../context/WorkspaceContext';
import { build90DayWeeks } from '../data/workspaces';
import type { PersonaId, StageId } from '../types/startup';

interface JourneyPageProps {
  initialPersona?: string;
  onNavigate: (path: string) => void;
}

export const JourneyPage: React.FC<JourneyPageProps> = ({ initialPersona, onNavigate }) => {
  const { activeWorkspace, updateWorkspace } = useWorkspace();
  const validInitial = PERSONA_JOURNEYS.some((p) => p.id === initialPersona)
    ? (initialPersona as PersonaId)
    : activeWorkspace.onboarding.persona;

  const [persona, setPersona] = useState<PersonaId>(validInitial);
  const [stage, setStage] = useState<StageId>(activeWorkspace.onboarding.stage);
  const [weeklyHours, setWeeklyHours] = useState<number>(activeWorkspace.onboarding.weeklyHours);
  const [experience, setExperience] = useState(activeWorkspace.onboarding.experience);
  const [domain, setDomain] = useState(activeWorkspace.onboarding.domain);
  const [teamComposition, setTeamComposition] = useState(activeWorkspace.onboarding.teamComposition);
  const [primaryChallenge, setPrimaryChallenge] = useState(activeWorkspace.onboarding.primaryChallenge);
  const [goal, setGoal] = useState(activeWorkspace.onboarding.goal);
  const [saved, setSaved] = useState(false);

  const activeJourney = PERSONA_JOURNEYS.find((p) => p.id === persona) || PERSONA_JOURNEYS[0];

  const applyOnboarding = (e: React.FormEvent) => {
    e.preventDefault();
    updateWorkspace((prev) => ({
      ...prev,
      startup: {
        ...prev.startup,
        stage,
      },
      onboarding: {
        completed: true,
        persona,
        stage,
        weeklyHours,
        experience,
        domain,
        teamComposition,
        primaryChallenge,
        goal,
      },
      plan90: {
        ...prev.plan90,
        weeklyHours,
        weeks: prev.meta.isDemo ? prev.plan90.weeks : build90DayWeeks(weeklyHours, false),
      },
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="container section">
      <div style={{ maxWidth: '70ch', marginBottom: '2rem' }}>
        <span className="badge badge-teal">PERSONALIZED FOUNDER ONBOARDING</span>
        <h1 style={{ marginTop: '0.5rem' }}>Design Your Learning &amp; Execution Journey</h1>
        <p>
          Answer seven practical questions about your stage, time budget, experience, and current constraint. We will tailor your recommended chapters, companion templates, and 90-day execution cadence immediately.
        </p>
      </div>

      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <form onSubmit={applyOnboarding} className="card">
          <h3>Tell Us Where You Are Starting</h3>
          <div className="field">
            <label htmlFor="persona-select">1. Which Founder Situation Best Fits You?</label>
            <select
              id="persona-select"
              className="select"
              value={persona}
              onChange={(e) => setPersona(e.target.value as PersonaId)}
            >
              {PERSONA_JOURNEYS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-2">
            <div className="field">
              <label htmlFor="stage-select">2. Current Startup Stage</label>
              <select
                id="stage-select"
                className="select"
                value={stage}
                onChange={(e) => setStage(e.target.value as StageId)}
              >
                <option value="curiosity">Curiosity (No idea yet)</option>
                <option value="discovery">Problem Discovery</option>
                <option value="team_formation">Co-Founder &amp; Team Formation</option>
                <option value="validation">Demand Validation</option>
                <option value="mvp_build">Building First MVP</option>
                <option value="pmf_search">Searching for PMF</option>
                <option value="first_revenue">First Paying Customers</option>
                <option value="scaling">Scaling Sustainable Revenue</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="hours-select">3. Realistic Weekly Hours Available</label>
              <select
                id="hours-select"
                className="select"
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(Number(e.target.value))}
              >
                <option value={5}>5 hrs / week (Exploratory)</option>
                <option value={10}>10 hrs / week (Evenings &amp; Weekends)</option>
                <option value={20}>20 hrs / week (Serious Part-Time)</option>
                <option value={40}>40+ hrs / week (Full-Time Sprint)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-2">
            <div className="field">
              <label>4. Background &amp; Experience</label>
              <input
                className="input"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="e.g., Operations manager, software engineer, student"
              />
            </div>
            <div className="field">
              <label>5. Domain Knowledge / Industry Interest</label>
              <input
                className="input"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="e.g., Healthcare ops, logistics, education"
              />
            </div>
          </div>

          <div className="field">
            <label>6. Team Composition</label>
            <input
              className="input"
              value={teamComposition}
              onChange={(e) => setTeamComposition(e.target.value)}
              placeholder="e.g., Solo founder, 2 co-founders, looking for technical partner"
            />
          </div>

          <div className="field">
            <label>7. Primary Challenge &amp; 90-Day Goal</label>
            <textarea
              className="textarea"
              rows={2}
              value={primaryChallenge}
              onChange={(e) => setPrimaryChallenge(e.target.value)}
              placeholder="What single bottleneck or uncertainty matters most right now?"
            />
          </div>

          <div className="field">
            <label>Desired Outcome (Next 90 Days)</label>
            <input
              className="input"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g., Validate 1 painful workflow and close 2 bounded paid pilots"
            />
          </div>

          <div className="btn-row">
            <button type="submit" className="btn btn-primary">
              <Compass size={15} /> Save Journey &amp; Personalize 90-Day Plan
            </button>
            {saved && <span className="badge badge-forest"><CheckCircle2 size={13} /> Saved to Workspace!</span>}
          </div>
        </form>

        {/* Recommended Personalized Roadmap */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="card">
            <span className="badge badge-teal">RECOMMENDED PATHWAY</span>
            <h2 style={{ marginTop: '0.5rem' }}>{activeJourney.title}</h2>
            <p>{activeJourney.description}</p>

            <div className="callout">
              <div className="callout-title"><Target size={15} /> Your Recommended First Real-World Action</div>
              <p style={{ marginBottom: 0, fontSize: '0.88rem' }}>{activeJourney.firstAction}</p>
            </div>

            <h4 style={{ marginTop: '1.1rem' }}>Priority Chapters to Start With</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              {activeJourney.recommendedChapters.map((chNum) => {
                const ch = CHAPTERS.find((c) => c.number === chNum);
                if (!ch) return null;
                return (
                  <button
                    key={chNum}
                    type="button"
                    className="ws-nav-btn"
                    style={{ border: '1px solid var(--border-subtle)' }}
                    onClick={() => onNavigate(`/chapters/${chNum}`)}
                  >
                    <span>
                      <strong>Ch. {ch.number}:</strong> {ch.title}
                    </span>
                    <ArrowRight size={14} color="var(--accent-teal)" />
                  </button>
                );
              })}
            </div>

            <h4 style={{ marginTop: '1.1rem' }}>Recommended Workspace Modules &amp; Templates</h4>
            <div className="btn-row" style={{ marginTop: '0.5rem' }}>
              {activeJourney.firstModules.map((mod) => (
                <button
                  key={mod}
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => onNavigate(`/workspace/${mod}`)}
                >
                  Open {mod}
                </button>
              ))}
              {activeJourney.startingTemplates.map((tplId) => (
                <button
                  key={tplId}
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() => onNavigate(`/toolkit?template=${tplId}`)}
                >
                  Template: {tplId}
                </button>
              ))}
            </div>
          </div>

          <div className="panel-navy">
            <h3>Ready to Execute Your Next 90 Days?</h3>
            <p style={{ fontSize: '0.88rem' }}>
              Your personalized {weeklyHours} hrs/week plan adapts weekly goals across Discover (Days 1–30), Build &amp; Validate (Days 31–60), and Sell &amp; Learn (Days 61–90).
            </p>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('/challenge')}>
              Open My 90-Day Startup Challenge <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
