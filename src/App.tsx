import { useEffect } from 'react';
import { Briefcase, Cpu, FileText, FolderOpen } from 'lucide-react';
import { AboutApp } from './apps/AboutApp';
import { CodeIdeApp } from './apps/CodeIdeApp';
import { ContactApp } from './apps/ContactApp';
import { ExperienceApp } from './apps/ExperienceApp';
import { FilesApp } from './apps/FilesApp';
import { ProjectsApp } from './apps/ProjectsApp';
import { ResumeApp } from './apps/ResumeApp';
import { SettingsApp } from './apps/SettingsApp';
import { TerminalApp } from './apps/TerminalApp';
import { Dock } from './components/Dock';
import { MenuBar } from './components/MenuBar';
import { RecruiterView } from './components/RecruiterView';
import { SpotlightDialog } from './components/SpotlightDialog';
import { WindowFrame } from './components/WindowFrame';
import { useOSStore } from './store/useOSStore';

export function App() {
  const theme = useOSStore((s) => s.theme);
  const wallpaper = useOSStore((s) => s.wallpaper);
  const viewMode = useOSStore((s) => s.viewMode);
  const openApp = useOSStore((s) => s.openApp);
  const selectProject = useOSStore((s) => s.selectProject);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
  }, [theme]);

  return (
    <div className="desktop-shell" data-wallpaper={wallpaper}>
      <MenuBar />

      {viewMode === 'recruiter' ? (
        <RecruiterView />
      ) : (
        <main
          className="desktop-workspace"
          aria-label="SreeOS interactive desktop"
          style={{
            position: 'relative',
            flex: 1,
            minBlockSize: 0,
          }}
        >
          {/* Subtle Desktop Shortcut Icons */}
          <div
            className="desktop-shortcuts"
            aria-label="Desktop shortcuts"
            style={{
              position: 'absolute',
              insetBlockStart: '24px',
              insetInlineEnd: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              zIndex: 1,
            }}
          >
            {[
              { label: 'TinyDB Lab', icon: <Cpu size={20} />, onClick: () => selectProject('tinydb') },
              { label: 'Experience', icon: <Briefcase size={20} />, onClick: () => openApp('experience') },
              { label: 'Files', icon: <FolderOpen size={20} />, onClick: () => openApp('files') },
              { label: 'Resume', icon: <FileText size={20} />, onClick: () => openApp('resume') },
            ].map((shortcut) => (
              <button
                key={shortcut.label}
                type="button"
                onClick={shortcut.onClick}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '5px',
                  inlineSize: '78px',
                  padding: '8px 6px',
                  borderRadius: '12px',
                  border: '1px solid transparent',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                <span
                  style={{
                    display: 'grid',
                    placeItems: 'center',
                    inlineSize: '42px',
                    blockSize: '42px',
                    borderRadius: '12px',
                    background: 'var(--surface)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--accent)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  {shortcut.icon}
                </span>
                <span style={{ fontSize: '0.72rem', fontWeight: 600 }}>{shortcut.label}</span>
              </button>
            ))}
          </div>

          <WindowFrame id="about">
            <AboutApp />
          </WindowFrame>

          <WindowFrame id="terminal">
            <TerminalApp />
          </WindowFrame>

          <WindowFrame id="projects">
            <ProjectsApp />
          </WindowFrame>

          <WindowFrame id="experience">
            <ExperienceApp />
          </WindowFrame>

          <WindowFrame id="ide">
            <CodeIdeApp />
          </WindowFrame>

          <WindowFrame id="files">
            <FilesApp />
          </WindowFrame>

          <WindowFrame id="resume">
            <ResumeApp />
          </WindowFrame>

          <WindowFrame id="contact">
            <ContactApp />
          </WindowFrame>

          <WindowFrame id="settings">
            <SettingsApp />
          </WindowFrame>

          <Dock />
        </main>
      )}

      <SpotlightDialog />
    </div>
  );
}

export default App;
