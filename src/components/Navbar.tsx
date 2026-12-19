import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
  Briefcase,
} from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
  onOpenChief: () => void;
}

const PUBLIC_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/about-book', label: 'About Book' },
  { path: '/about-author', label: 'Author' },
  { path: '/chapters', label: '16 Chapters' },
  { path: '/journey', label: 'Journey' },
  { path: '/toolkit', label: 'Toolkit' },
  { path: '/prompts', label: 'Prompts' },
  { path: '/simulator', label: 'Simulator' },
  { path: '/challenge', label: '90-Day Plan' },
  { path: '/resources', label: 'Resources' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenSearch,
  onOpenChief,
}) => {
  const { activeWorkspace, workspaces, switchWorkspace, theme, toggleTheme } = useWorkspace();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(path + '/');
  };

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  const personalWs = workspaces.find((w) => !w.meta.isDemo);

  return (
    <>
      <div className="demo-banner no-print" role="region" aria-label="Workspace mode status">
        <div className="container demo-banner-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            {activeWorkspace.meta.isDemo ? (
              <>
                <span className="badge badge-amber">FICTIONAL DEMO MODE</span>
                <span>
                  Exploring <strong>FlowPilot AI</strong> (fictional book case study — Maya, Arjun &amp; Lena).
                </span>
              </>
            ) : (
              <>
                <span className="badge badge-teal">PRIVATE LOCAL WORKSPACE</span>
                <span>
                  Active: <strong>{activeWorkspace.startup.name}</strong> — stored locally in your browser (never uploaded).
                </span>
              </>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {activeWorkspace.meta.isDemo && personalWs ? (
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={() => switchWorkspace(personalWs.meta.id)}
              >
                Switch to My Private Workspace
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => switchWorkspace('demo-flowpilot')}
              >
                Explore FlowPilot AI Demo
              </button>
            )}
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#/"
            className="brand-link"
            onClick={(e) => handleLink(e, '/')}
            aria-label="The AI-Native Startup Home"
          >
            <span className="brand-mark" aria-hidden="true">
              <Compass size={18} />
            </span>
            <span className="brand-text">
              <span className="brand-title">The AI-Native Startup</span>
              <span className="brand-sub">From Curiosity to Company</span>
            </span>
          </a>

          <nav
            className={`primary-nav ${menuOpen ? 'open' : ''}`}
            aria-label="Main navigation"
          >
            {PUBLIC_LINKS.map((link) => (
              <a
                key={link.path}
                href={`#${link.path}`}
                className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                onClick={(e) => handleLink(e, link.path)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#/workspace/dashboard"
              className={`nav-link ${isActive('/workspace') ? 'active' : ''}`}
              onClick={(e) => handleLink(e, '/workspace/dashboard')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Briefcase size={14} /> Workspace
            </a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn-secondary btn-icon"
              onClick={onOpenSearch}
              aria-label="Search chapters, templates, and prompts"
              title="Search chapters, templates & prompts"
            >
              <Search size={16} />
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-icon"
              onClick={onOpenChief}
              aria-label="Open AI Founder Chief of Staff"
              title="Founder Chief of Staff"
            >
              <Sparkles size={16} />
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-icon"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm header-os-btn"
              onClick={() => onNavigate('/workspace/dashboard')}
            >
              <BookOpen size={14} /> OS
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-icon mobile-menu-btn"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
