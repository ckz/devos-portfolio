'use client';
import { useState, useCallback } from 'react';
import { AppId, WindowState } from './types';
import Window from './Window';
import AboutApp from './apps/AboutApp';
import ProjectsApp from './apps/ProjectsApp';
import TerminalApp from './apps/TerminalApp';
import SkillsApp from './apps/SkillsApp';
import FinderApp from './apps/FinderApp';
import ContactApp from './apps/ContactApp';
import MusicApp from './apps/MusicApp';

const APP_CONTENT: Record<AppId, React.ReactNode> = {
  about: <AboutApp />,
  projects: <ProjectsApp />,
  terminal: <TerminalApp />,
  skills: <SkillsApp />,
  finder: <FinderApp />,
  contact: <ContactApp />,
  music: <MusicApp />,
};

const DEFAULT_WINDOWS: WindowState[] = [
  { id: 'about',    title: 'About Alex.app',    isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 80,  y: 60,  width: 560, height: 420 },
  { id: 'projects', title: 'Projects.app',       isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 120, y: 80,  width: 680, height: 500 },
  { id: 'terminal', title: 'Terminal.app',       isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 160, y: 100, width: 620, height: 420 },
  { id: 'skills',   title: 'Skills.app',         isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 200, y: 120, width: 560, height: 460 },
  { id: 'finder',   title: 'Finder.app',         isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 240, y: 140, width: 600, height: 400 },
  { id: 'contact',  title: 'Mail.app',           isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 280, y: 160, width: 540, height: 440 },
  { id: 'music',    title: 'Music.app',          isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 320, y: 180, width: 340, height: 280 },
];

export default function WindowManager() {
  const [windows, setWindows] = useState<WindowState[]>(DEFAULT_WINDOWS);
  const [topZ, setTopZ] = useState(20);

  const openApp = useCallback((id: AppId) => {
    setTopZ(z => z + 1);
    setWindows(ws => ws.map(w =>
      w.id === id ? { ...w, isOpen: true, isMinimized: false, zIndex: topZ + 1 } : w
    ));
  }, [topZ]);

  const closeApp = useCallback((id: AppId) => {
    setWindows(ws => ws.map(w => w.id === id ? { ...w, isOpen: false } : w));
  }, []);

  const minimizeApp = useCallback((id: AppId) => {
    setWindows(ws => ws.map(w => w.id === id ? { ...w, isMinimized: true } : w));
  }, []);

  const focusApp = useCallback((id: AppId) => {
    setTopZ(z => z + 1);
    setWindows(ws => ws.map(w => w.id === id ? { ...w, zIndex: topZ + 1 } : w));
  }, [topZ]);

  const updatePosition = useCallback((id: AppId, x: number, y: number) => {
    setWindows(ws => ws.map(w => w.id === id ? { ...w, x, y } : w));
  }, []);

  const updateSize = useCallback((id: AppId, width: number, height: number) => {
    setWindows(ws => ws.map(w => w.id === id ? { ...w, width, height } : w));
  }, []);

  return (
    <>
      {windows.map(win =>
        win.isOpen && !win.isMinimized ? (
          <Window
            key={win.id}
            state={win}
            onClose={() => closeApp(win.id)}
            onMinimize={() => minimizeApp(win.id)}
            onFocus={() => focusApp(win.id)}
            onMove={(x, y) => updatePosition(win.id, x, y)}
            onResize={(w, h) => updateSize(win.id, w, h)}
          >
            {APP_CONTENT[win.id]}
          </Window>
        ) : null
      )}
      {/* Expose openApp to dock via custom event */}
      <OpenAppListener onOpen={openApp} minimized={windows.filter(w => w.isMinimized)} onRestore={openApp} />
    </>
  );
}

function OpenAppListener({ onOpen, minimized, onRestore }: {
  onOpen: (id: AppId) => void;
  minimized: WindowState[];
  onRestore: (id: AppId) => void;
}) {
  if (typeof window !== 'undefined') {
    (window as any).__devos_openApp = onOpen;
    (window as any).__devos_minimized = minimized;
    (window as any).__devos_restoreApp = onRestore;
  }
  return null;
}
