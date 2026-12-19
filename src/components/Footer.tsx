import React from 'react';

export const Footer: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="site-footer no-print">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>The AI-Native Startup</h4>
            <p>
              <strong>From Curiosity to Company</strong> — A living startup operating system authored by <strong>Satya Gunampalli</strong>.
            </p>
            <p style={{ fontStyle: 'italic', color: '#5eead4' }}>
              &ldquo;Be curious. Take responsibility. Build something useful. Learn from the result. Keep improving.&rdquo;
            </p>
          </div>
          <div>
            <h4>Living Book</h4>
            <ul className="footer-links">
              <li><a href="#/about-book" onClick={(e) => go(e, '/about-book')}>About the Book</a></li>
              <li><a href="#/about-author" onClick={(e) => go(e, '/about-author')}>About Satya Gunampalli</a></li>
              <li><a href="#/chapters" onClick={(e) => go(e, '/chapters')}>All 16 Chapters</a></li>
              <li><a href="#/journey" onClick={(e) => go(e, '/journey')}>Personalized Founder Journey</a></li>
              <li><a href="#/resources" onClick={(e) => go(e, '/resources')}>Founder Resources</a></li>
            </ul>
          </div>
          <div>
            <h4>Operating Tools</h4>
            <ul className="footer-links">
              <li><a href="#/toolkit" onClick={(e) => go(e, '/toolkit')}>55 Startup Templates</a></li>
              <li><a href="#/prompts" onClick={(e) => go(e, '/prompts')}>16 AI Master Prompts</a></li>
              <li><a href="#/simulator" onClick={(e) => go(e, '/simulator')}>Startup Simulator</a></li>
              <li><a href="#/challenge" onClick={(e) => go(e, '/challenge')}>90-Day Startup Challenge</a></li>
            </ul>
          </div>
          <div>
            <h4>Private Workspace</h4>
            <ul className="footer-links">
              <li><a href="#/workspace/dashboard" onClick={(e) => go(e, '/workspace/dashboard')}>Startup Health Dashboard</a></li>
              <li><a href="#/workspace/ideas" onClick={(e) => go(e, '/workspace/ideas')}>Idea Evaluation Lab</a></li>
              <li><a href="#/workspace/agents" onClick={(e) => go(e, '/workspace/agents')}>AI Agent Registry</a></li>
              <li><a href="#/workspace/finance" onClick={(e) => go(e, '/workspace/finance')}>Unit Economics &amp; Scaling</a></li>
              <li><a href="#/workspace/reviews" onClick={(e) => go(e, '/workspace/reviews')}>Three Flywheels &amp; Reviews</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Satya Gunampalli — The AI-Native Startup Living OS.</span>
          <span>FlowPilot AI is a fictional demonstration example. Private workspaces stay locally in your browser.</span>
        </div>
      </div>
    </footer>
  );
};
