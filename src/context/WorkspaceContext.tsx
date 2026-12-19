import React, { createContext, useContext, useEffect, useState } from 'react';
import type { WorkspaceState } from '../types/startup';
import {
  createBlankPersonalWorkspace,
  createFlowPilotDemoWorkspace,
} from '../data/workspaces';

const STORAGE_KEY_WORKSPACES = 'ai_native_startup_workspaces_v1';
const STORAGE_KEY_ACTIVE = 'ai_native_startup_active_ws_v1';
const STORAGE_KEY_THEME = 'ai_native_startup_theme_v1';

interface WorkspaceContextValue {
  workspaces: WorkspaceState[];
  activeWorkspace: WorkspaceState;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  switchWorkspace: (id: string) => void;
  createNewWorkspace: (name: string) => void;
  resetDemoWorkspace: () => void;
  updateWorkspace: (updater: (prev: WorkspaceState) => WorkspaceState) => void;
  importWorkspace: (ws: WorkspaceState) => void;
  toggleBookmark: (itemId: string) => void;
  toggleChapterAction: (actionKey: string) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

function loadInitialWorkspaces(): WorkspaceState[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_WORKSPACES);
    if (raw) {
      const parsed = JSON.parse(raw) as WorkspaceState[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to clean defaults if storage is unavailable or corrupted
  }
  return [
    createFlowPilotDemoWorkspace(),
    createBlankPersonalWorkspace('My Private Startup Workspace'),
  ];
}

export const WorkspaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [workspaces, setWorkspaces] = useState<WorkspaceState[]>(loadInitialWorkspaces);
  const [activeId, setActiveId] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_ACTIVE) || 'demo-flowpilot';
    } catch {
      return 'demo-flowpilot';
    }
  });
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_THEME);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_WORKSPACES, JSON.stringify(workspaces));
    } catch {
      // ignore quota issues
    }
  }, [workspaces]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ACTIVE, activeId);
    } catch {
      // ignore
    }
  }, [activeId]);

  const activeWorkspace =
    workspaces.find((w) => w.meta.id === activeId) || workspaces[0];

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  const switchWorkspace = (id: string) => {
    if (workspaces.some((w) => w.meta.id === id)) {
      setActiveId(id);
    }
  };

  const createNewWorkspace = (name: string) => {
    const trimmed = name.trim() || 'New Startup Workspace';
    const next = createBlankPersonalWorkspace(trimmed);
    setWorkspaces((prev) => [...prev, next]);
    setActiveId(next.meta.id);
  };

  const resetDemoWorkspace = () => {
    const freshDemo = createFlowPilotDemoWorkspace();
    setWorkspaces((prev) =>
      prev.map((w) => (w.meta.id === 'demo-flowpilot' ? freshDemo : w))
    );
  };

  const updateWorkspace = (updater: (prev: WorkspaceState) => WorkspaceState) => {
    setWorkspaces((prev) =>
      prev.map((w) => {
        if (w.meta.id !== activeWorkspace.meta.id) return w;
        const updated = updater(w);
        return {
          ...updated,
          meta: {
            ...updated.meta,
            updatedAt: new Date().toISOString().slice(0, 10),
          },
        };
      })
    );
  };

  const importWorkspace = (ws: WorkspaceState) => {
    const imported: WorkspaceState = {
      ...ws,
      meta: {
        ...ws.meta,
        id: `ws-import-${Date.now()}`,
        isDemo: false,
        updatedAt: new Date().toISOString().slice(0, 10),
      },
    };
    setWorkspaces((prev) => [...prev, imported]);
    setActiveId(imported.meta.id);
  };

  const toggleBookmark = (itemId: string) => {
    updateWorkspace((prev) => {
      const exists = prev.actions.bookmarks.includes(itemId);
      return {
        ...prev,
        actions: {
          ...prev.actions,
          bookmarks: exists
            ? prev.actions.bookmarks.filter((b) => b !== itemId)
            : [...prev.actions.bookmarks, itemId],
        },
      };
    });
  };

  const toggleChapterAction = (actionKey: string) => {
    updateWorkspace((prev) => ({
      ...prev,
      actions: {
        ...prev.actions,
        completedChapterActions: {
          ...prev.actions.completedChapterActions,
          [actionKey]: !prev.actions.completedChapterActions[actionKey],
        },
      },
    }));
  };

  return (
    <WorkspaceContext.Provider
      value={{
        workspaces,
        activeWorkspace,
        theme,
        toggleTheme,
        switchWorkspace,
        createNewWorkspace,
        resetDemoWorkspace,
        updateWorkspace,
        importWorkspace,
        toggleBookmark,
        toggleChapterAction,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used within WorkspaceProvider');
  }
  return ctx;
}
