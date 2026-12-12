import { useEffect, useState } from 'react';
import {
  FileText,
  LayoutGrid,
  Monitor,
  Moon,
  RotateCcw,
  Search,
  Sun,
  Terminal,
} from 'lucide-react';
import { useOSStore } from '../store/useOSStore';

export function MenuBar() {
  const {
    activeWindowId,
    windows,
    theme,
    setTheme,
    viewMode,
    setViewMode,
    resetLayout,
    setSpotlightOpen,
  } = useOSStore();

  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const activeTitle =
    viewMode === 'recruiter'
      ? 'Quick Resume View'
      : activeWindowId
        ? windows[activeWindowId].title
        : 'Desktop';

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);

  const timeString = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        padding: '6px 14px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'color-mix(in srgb, var(--surface-solid) 78%, transparent)',
        backdropFilter: 'blur(16px)',
        zIndex: 900,
        flexShrink: 0,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minInlineSize: 0 }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            fontWeight: 700,
            fontSize: '0.86rem',
            letterSpacing: '-0.01em',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              display: 'grid',
              placeItems: 'center',
              inlineSize: '22px',
              blockSize: '22px',
              borderRadius: '6px',
              background: 'var(--accent)',
              color: isDark ? '#06111e' : '#ffffff',
              fontSize: '0.72rem',
              fontWeight: 800,
            }}
          >
            <Terminal size={13} />
          </span>
          <span>SreeOS</span>
        </div>

        <span
          aria-hidden="true"
          style={{
            inlineSize: '1px',
            blockSize: '14px',
            background: 'var(--border-subtle)',
          }}
        />

        <span
          style={{
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {activeTitle}
        </span>
      </div>

      <nav
        aria-label="System controls"
        style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}
      >
        <button
          type="button"
          className="os-btn"
          onClick={() => setViewMode(viewMode === 'os' ? 'recruiter' : 'os')}
          style={{ padding: '4px 10px', fontSize: '0.78rem' }}
          title="Switch between Interactive OS Desktop and Classic Scannable Resume View"
        >
          {viewMode === 'os' ? (
            <>
              <FileText size={14} />
              <span>Quick Resume View</span>
            </>
          ) : (
            <>
              <Monitor size={14} />
              <span>Interactive OS</span>
            </>
          )}
        </button>

        <button
          type="button"
          className="os-btn"
          onClick={() => setSpotlightOpen(true)}
          style={{ padding: '4px 10px', fontSize: '0.78rem' }}
          aria-label="Open Spotlight search (Command K)"
        >
          <Search size={13} />
          <span>Search</span>
          <kbd
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              padding: '1px 5px',
              borderRadius: '4px',
              background: 'var(--surface-solid)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            ⌘K
          </kbd>
        </button>

        {viewMode === 'os' && (
          <button
            type="button"
            className="os-btn"
            onClick={resetLayout}
            style={{ padding: '4px 9px', fontSize: '0.78rem' }}
            aria-label="Reset desktop window layout"
            title="Reset window layout"
          >
            <RotateCcw size={13} />
            <span className="hide-sm">Reset</span>
          </button>
        )}

        <button
          type="button"
          className="os-btn"
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          style={{ padding: '4px 9px', fontSize: '0.78rem' }}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {isDark ? <Sun size={14} /> : <Moon size={14} />}
        </button>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '0.78rem',
            fontFamily: 'var(--font-mono)',
            color: 'var(--text-secondary)',
            paddingInlineStart: '4px',
          }}
        >
          <LayoutGrid size={12} aria-hidden="true" />
          <time>{timeString}</time>
        </div>
      </nav>
    </header>
  );
}
