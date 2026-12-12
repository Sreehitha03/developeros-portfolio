import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  Code2,
  Cpu,
  FileText,
  FolderOpen,
  Home,
  Mail,
  Search,
  Settings,
  TerminalSquare,
} from 'lucide-react';
import { getAllFiles } from '../data/vfs';
import { PROJECTS } from '../data/profile';
import { useOSStore } from '../store/useOSStore';
import type { AppId } from '../store/useOSStore';

interface CommandEntry {
  id: string;
  label: string;
  hint: string;
  category: 'App' | 'Project' | 'File';
  action: () => void;
}

export function SpotlightDialog() {
  const {
    spotlightOpen,
    setSpotlightOpen,
    openApp,
    selectProject,
    openFileInIde,
    setViewMode,
  } = useOSStore();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen(!spotlightOpen);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [spotlightOpen, setSpotlightOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (spotlightOpen && !dialog.open) {
      setQuery('');
      setSelectedIdx(0);
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!spotlightOpen && dialog.open) {
      dialog.close();
    }
  }, [spotlightOpen]);

  const entries: CommandEntry[] = useMemo(() => {
    const apps: { id: AppId; label: string; hint: string }[] = [
      { id: 'about', label: 'Home / About Sreehitha', hint: 'Profile & overview' },
      { id: 'projects', label: 'Projects — Systems Lab', hint: 'TinyDB, Saga Engine, VulFix' },
      { id: 'experience', label: 'Experience & Education', hint: 'IBM, Franklin Templeton, IIIT-Dharwad' },
      { id: 'terminal', label: 'Terminal (xterm.js)', hint: 'Interactive shell & VFS' },
      { id: 'ide', label: 'Code Studio (IDE)', hint: 'Inspect code specs & READMEs' },
      { id: 'files', label: 'Files Explorer', hint: 'Browse /home/sreehitha' },
      { id: 'resume', label: 'Resume Viewer', hint: 'Printable one-page resume' },
      { id: 'contact', label: 'Contact & Links', hint: 'Email, GitHub, LinkedIn' },
      { id: 'settings', label: 'Appearance & Wallpapers', hint: 'Dark/light theme & backdrop' },
    ];

    const appEntries: CommandEntry[] = apps.map((a) => ({
      id: `app-${a.id}`,
      label: a.label,
      hint: a.hint,
      category: 'App',
      action: () => openApp(a.id),
    }));

    const projectEntries: CommandEntry[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: p.name,
      hint: p.subtitle,
      category: 'Project',
      action: () => selectProject(p.id),
    }));

    const fileEntries: CommandEntry[] = getAllFiles().map((f) => ({
      id: `file-${f.path}`,
      label: f.name,
      hint: f.path.replace('/home/sreehitha', '~'),
      category: 'File',
      action: () => openFileInIde(f.path),
    }));

    return [
      {
        id: 'mode-recruiter',
        label: 'Switch to Quick Resume View',
        hint: 'Classic scrollable portfolio layout',
        category: 'App',
        action: () => setViewMode('recruiter'),
      },
      ...appEntries,
      ...projectEntries,
      ...fileEntries,
    ];
  }, [openApp, selectProject, openFileInIde, setViewMode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 10);
    return entries
      .filter(
        (e) =>
          e.label.toLowerCase().includes(q) ||
          e.hint.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q),
      )
      .slice(0, 10);
  }, [entries, query]);

  const runEntry = (entry: CommandEntry) => {
    entry.action();
    setSpotlightOpen(false);
  };

  const renderIcon = (entry: CommandEntry) => {
    if (entry.category === 'Project') return <Cpu size={15} />;
    if (entry.category === 'File') return <Code2 size={15} />;
    if (entry.id.includes('terminal')) return <TerminalSquare size={15} />;
    if (entry.id.includes('experience')) return <Briefcase size={15} />;
    if (entry.id.includes('files')) return <FolderOpen size={15} />;
    if (entry.id.includes('resume')) return <FileText size={15} />;
    if (entry.id.includes('contact')) return <Mail size={15} />;
    if (entry.id.includes('settings')) return <Settings size={15} />;
    return <Home size={15} />;
  };

  return (
    <dialog
      ref={dialogRef}
      className="os-dialog"
      aria-label="Spotlight command search"
      onClose={() => setSpotlightOpen(false)}
      onClick={(e) => {
        if (e.target === dialogRef.current) setSpotlightOpen(false);
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '14px 16px',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <Search size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          <label htmlFor="spotlight-input" className="visually-hidden">
            Search apps, projects, and files
          </label>
          <input
            ref={inputRef}
            id="spotlight-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIdx((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIdx((i) => Math.max(0, i - 1));
              } else if (e.key === 'Enter' && filtered[selectedIdx]) {
                e.preventDefault();
                runEntry(filtered[selectedIdx]);
              }
            }}
            placeholder="Jump to TinyDB, IBM, Terminal, Resume, wal_recovery.cpp..."
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              color: 'var(--text-primary)',
              fontSize: '0.96rem',
              fontFamily: 'inherit',
              outline: 'none',
            }}
          />
          <button
            type="button"
            className="os-btn"
            onClick={() => setSpotlightOpen(false)}
            style={{ padding: '4px 8px', fontSize: '0.72rem' }}
          >
            Esc
          </button>
        </div>

        <ul
          className="os-scroll"
          style={{
            listStyle: 'none',
            margin: 0,
            padding: '8px',
            maxBlockSize: '340px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          {filtered.length === 0 ? (
            <li
              style={{
                padding: '20px',
                textAlign: 'center',
                color: 'var(--text-secondary)',
                fontSize: '0.88rem',
              }}
            >
              No matching apps, projects, or files.
            </li>
          ) : (
            filtered.map((entry, idx) => {
              const selected = idx === selectedIdx;
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => runEntry(entry)}
                    onMouseEnter={() => setSelectedIdx(idx)}
                    style={{
                      inlineSize: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: 'none',
                      background: selected ? 'var(--accent-soft)' : 'transparent',
                      color: 'var(--text-primary)',
                      cursor: 'pointer',
                      textAlign: 'start',
                      fontFamily: 'inherit',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minInlineSize: 0 }}>
                      <span style={{ color: 'var(--accent)', display: 'grid', placeItems: 'center' }}>
                        {renderIcon(entry)}
                      </span>
                      <div style={{ minInlineSize: 0 }}>
                        <div
                          style={{
                            fontSize: '0.88rem',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {entry.label}
                        </div>
                        <div
                          style={{
                            fontSize: '0.75rem',
                            color: 'var(--text-secondary)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {entry.hint}
                        </div>
                      </div>
                    </div>
                    <span className="os-chip" style={{ flexShrink: 0 }}>
                      {entry.category}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </dialog>
  );
}
