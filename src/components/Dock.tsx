import {
  Briefcase,
  Code2,
  Cpu,
  FileText,
  FolderOpen,
  Home,
  Mail,
  Settings,
  TerminalSquare,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useOSStore } from '../store/useOSStore';
import type { AppId } from '../store/useOSStore';

interface DockItem {
  id: AppId;
  label: string;
  icon: ReactNode;
  accent: string;
}

const DOCK_ITEMS: DockItem[] = [
  { id: 'about', label: 'Home', icon: <Home size={19} />, accent: '#38bdf8' },
  { id: 'projects', label: 'Projects', icon: <Cpu size={19} />, accent: '#a78bfa' },
  { id: 'experience', label: 'Experience', icon: <Briefcase size={19} />, accent: '#34d399' },
  { id: 'terminal', label: 'Terminal', icon: <TerminalSquare size={19} />, accent: '#f59e0b' },
  { id: 'ide', label: 'Code IDE', icon: <Code2 size={19} />, accent: '#60a5fa' },
  { id: 'files', label: 'Files', icon: <FolderOpen size={19} />, accent: '#fbbf24' },
  { id: 'resume', label: 'Resume', icon: <FileText size={19} />, accent: '#f472b6' },
  { id: 'contact', label: 'Contact', icon: <Mail size={19} />, accent: '#2dd4bf' },
  { id: 'settings', label: 'Theme', icon: <Settings size={19} />, accent: '#94a3b8' },
];

export function Dock() {
  const { windows, activeWindowId, openApp, minimizeApp, focusApp } = useOSStore();

  const handleDockClick = (id: AppId) => {
    const win = windows[id];
    if (win.isOpen && !win.isMinimized && activeWindowId === id) {
      minimizeApp(id);
    } else if (win.isOpen) {
      focusApp(id);
    } else {
      openApp(id);
    }
  };

  return (
    <nav
      aria-label="Application dock"
      style={{
        position: 'fixed',
        insetBlockEnd: '12px',
        insetInlineStart: '50%',
        transform: 'translateX(-50%)',
        zIndex: 950,
        maxInlineSize: 'calc(100vw - 20px)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '7px 10px',
          borderRadius: '18px',
          border: '1px solid var(--border-subtle)',
          background: 'color-mix(in srgb, var(--surface-solid) 82%, transparent)',
          backdropFilter: 'blur(20px) saturate(160%)',
          boxShadow: '0 16px 40px rgba(2, 6, 23, 0.35)',
          overflowX: 'auto',
          scrollbarWidth: 'none',
        }}
      >
        {DOCK_ITEMS.map((item) => {
          const win = windows[item.id];
          const isActive = win.isOpen && !win.isMinimized && activeWindowId === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleDockClick(item.id)}
              aria-label={`${item.label}${win.isOpen ? ' (open)' : ''}`}
              aria-pressed={isActive}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                minInlineSize: '56px',
                padding: '6px 8px 5px',
                borderRadius: '12px',
                border: isActive
                  ? '1px solid color-mix(in srgb, var(--accent) 45%, transparent)'
                  : '1px solid transparent',
                background: isActive ? 'var(--accent-soft)' : 'transparent',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                fontFamily: 'inherit',
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  display: 'grid',
                  placeItems: 'center',
                  inlineSize: '34px',
                  blockSize: '34px',
                  borderRadius: '10px',
                  background: `color-mix(in srgb, ${item.accent} 18%, var(--surface-elevated))`,
                  color: item.accent,
                  border: `1px solid color-mix(in srgb, ${item.accent} 32%, transparent)`,
                }}
              >
                {item.icon}
              </span>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  whiteSpace: 'nowrap',
                }}
              >
                {item.label}
              </span>
              {win.isOpen && (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    insetBlockEnd: '1px',
                    inlineSize: isActive ? '14px' : '5px',
                    blockSize: '3px',
                    borderRadius: '999px',
                    background: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                    transition: 'width 0.15s ease',
                  }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
