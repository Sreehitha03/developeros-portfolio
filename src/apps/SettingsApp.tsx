import { Monitor, Moon, RotateCcw, Sun } from 'lucide-react';
import { useOSStore } from '../store/useOSStore';
import type { ThemeMode, WallpaperId } from '../store/useOSStore';

const WALLPAPERS: { id: WallpaperId; label: string; desc: string }[] = [
  { id: 'aurora', label: 'Nebula Aurora', desc: 'Soft cyan & violet glow' },
  { id: 'circuit', label: 'Silicon Dots', desc: 'Clean precision dot matrix' },
  { id: 'grid', label: 'Engineering Grid', desc: 'Blueprint graph lines' },
  { id: 'minimal', label: 'Studio Minimal', desc: 'Distraction-free gradient' },
];

export function SettingsApp() {
  const { theme, setTheme, wallpaper, setWallpaper, resetLayout } = useOSStore();

  const themes: { id: ThemeMode; label: string; icon: typeof Sun }[] = [
    { id: 'dark', label: 'Dark', icon: Moon },
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'system', label: 'System', icon: Monitor },
  ];

  return (
    <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h2 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 700 }}>Color Theme</h2>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {themes.map((t) => {
            const Icon = t.icon;
            const active = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTheme(t.id)}
                className={active ? 'os-btn primary' : 'os-btn'}
              >
                <Icon size={14} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h2 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 700 }}>Desktop Wallpaper</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '10px' }}>
          {WALLPAPERS.map((wp) => {
            const active = wallpaper === wp.id;
            return (
              <button
                key={wp.id}
                type="button"
                aria-pressed={active}
                onClick={() => setWallpaper(wp.id)}
                style={{
                  padding: '12px',
                  borderRadius: '11px',
                  border: active
                    ? '2px solid var(--accent)'
                    : '1px solid var(--border-subtle)',
                  background: 'var(--surface-elevated)',
                  color: 'var(--text-primary)',
                  textAlign: 'start',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>{wp.label}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBlockStart: '2px' }}>
                  {wp.desc}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h2 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 700 }}>Window Workspace</h2>
        <div>
          <button type="button" className="os-btn" onClick={resetLayout}>
            <RotateCcw size={14} />
            <span>Reset Default Windows</span>
          </button>
        </div>
      </section>
    </div>
  );
}
