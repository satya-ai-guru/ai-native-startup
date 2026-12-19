import React, { useEffect, useState } from 'react';
import { WorkspaceProvider } from './context/WorkspaceContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { ChiefOfStaffDrawer } from './components/ChiefOfStaffDrawer';
import { HomePage } from './pages/HomePage';
import {
  AboutAuthorPage,
  AboutBookPage,
  FounderResourcesPage,
} from './pages/AboutBookAndAuthorPages';
import { ChapterDetailPage, ExploreChaptersPage } from './pages/ChaptersPages';
import { PromptLibraryPage, ToolkitPage } from './pages/ToolkitAndPromptsPages';
import { JourneyPage } from './pages/JourneyPage';
import { SimulatorPage } from './pages/SimulatorPage';
import { Challenge90Page } from './pages/Challenge90Page';
import { WorkspacePage } from './pages/WorkspacePage';

function parseHashRoute(): { pathname: string; params: URLSearchParams } {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const pathname = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  return { pathname, params: new URLSearchParams(queryPart || '') };
}

const AppShell: React.FC = () => {
  const [route, setRoute] = useState(parseHashRoute);
  const [searchOpen, setSearchOpen] = useState(false);
  const [chiefOpen, setChiefOpen] = useState(false);

  const navigate = (target: string) => {
    const clean = target.startsWith('/') ? target : `/${target}`;
    window.location.hash = `#${clean}`;
    setRoute(parseHashRoute());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onHash = () => setRoute(parseHashRoute());
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('hashchange', onHash);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    const p = route.pathname;
    let title = 'The AI-Native Startup — From Curiosity to Company | Satya Gunampalli';
    if (p.startsWith('/chapters/')) {
      title = `Chapter ${p.split('/')[2]} | The AI-Native Startup`;
    } else if (p === '/chapters') {
      title = '16 Interactive Chapters | The AI-Native Startup';
    } else if (p === '/toolkit') {
      title = 'Interactive Startup Toolkit (55 Templates) | The AI-Native Startup';
    } else if (p === '/prompts') {
      title = 'AI Agent Prompt Library | The AI-Native Startup';
    } else if (p === '/simulator') {
      title = 'Startup Simulator | The AI-Native Startup';
    } else if (p === '/challenge') {
      title = '90-Day Startup Challenge | The AI-Native Startup';
    } else if (p.startsWith('/workspace')) {
      title = 'Startup OS Workspace | The AI-Native Startup';
    }
    document.title = title;
  }, [route.pathname]);

  const renderPage = () => {
    const { pathname, params } = route;

    if (pathname === '/' || pathname === '') {
      return <HomePage onNavigate={navigate} onOpenChief={() => setChiefOpen(true)} />;
    }
    if (pathname === '/about-book') {
      return <AboutBookPage onNavigate={navigate} />;
    }
    if (pathname === '/about-author') {
      return <AboutAuthorPage onNavigate={navigate} />;
    }
    if (pathname === '/resources') {
      return <FounderResourcesPage onNavigate={navigate} />;
    }
    if (pathname === '/chapters') {
      return <ExploreChaptersPage onNavigate={navigate} />;
    }
    if (pathname.startsWith('/chapters/')) {
      const num = Number(pathname.split('/')[2]);
      if (num >= 1 && num <= 16) {
        return <ChapterDetailPage chapterNumber={num} onNavigate={navigate} />;
      }
      return <ExploreChaptersPage onNavigate={navigate} />;
    }
    if (pathname === '/journey') {
      return <JourneyPage initialPersona={params.get('persona') || undefined} onNavigate={navigate} />;
    }
    if (pathname === '/toolkit') {
      return <ToolkitPage initialTemplateId={params.get('template') || undefined} />;
    }
    if (pathname === '/prompts') {
      return <PromptLibraryPage onNavigate={navigate} />;
    }
    if (pathname === '/simulator') {
      return <SimulatorPage />;
    }
    if (pathname === '/challenge') {
      return <Challenge90Page />;
    }
    if (pathname === '/workspace' || pathname.startsWith('/workspace/')) {
      const mod = pathname.split('/')[2] || 'dashboard';
      return (
        <WorkspacePage
          moduleId={mod}
          onNavigate={navigate}
          onOpenChief={() => setChiefOpen(true)}
        />
      );
    }

    return <HomePage onNavigate={navigate} onOpenChief={() => setChiefOpen(true)} />;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar
        currentPath={route.pathname}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenChief={() => setChiefOpen(true)}
      />
      <main id="main-content" style={{ flex: 1 }}>
        {renderPage()}
      </main>
      {!route.pathname.startsWith('/workspace') && <Footer onNavigate={navigate} />}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
      <ChiefOfStaffDrawer
        open={chiefOpen}
        onOpen={() => setChiefOpen(true)}
        onClose={() => setChiefOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
};

export const App: React.FC = () => (
  <WorkspaceProvider>
    <AppShell />
  </WorkspaceProvider>
);

export default App;
