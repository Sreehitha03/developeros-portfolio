import { useState } from 'react';
import { ArrowLeft, ChevronRight, FileText, Folder } from 'lucide-react';
import { getNodeAtPath } from '../data/vfs';
import { useOSStore } from '../store/useOSStore';

export function FilesApp() {
  const [cwd, setCwd] = useState('/home/sreehitha');
  const openFileInIde = useOSStore((s) => s.openFileInIde);

  const currentNode = getNodeAtPath(cwd);
  const children = currentNode && currentNode.type === 'dir' ? Object.values(currentNode.children) : [];

  const sorted = [...children].sort((a, b) => {
    if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  const goUp = () => {
    if (cwd === '/home/sreehitha') return;
    const parts = cwd.split('/').filter(Boolean);
    parts.pop();
    setCwd(`/${parts.join('/')}`);
  };

  const segments = cwd.replace('/home/sreehitha', '~').split('/').filter(Boolean);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', blockSize: '100%' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 14px',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'var(--surface-elevated)',
        }}
      >
        <button
          type="button"
          className="os-btn"
          onClick={goUp}
          disabled={cwd === '/home/sreehitha'}
          aria-label="Go to parent directory"
          style={{ padding: '5px 8px', opacity: cwd === '/home/sreehitha' ? 0.5 : 1 }}
        >
          <ArrowLeft size={14} />
        </button>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            flexWrap: 'wrap',
          }}
        >
          {segments.map((seg, i) => (
            <span key={`${seg}-${i}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              {i > 0 && <ChevronRight size={13} style={{ color: 'var(--text-secondary)' }} />}
              <span>{seg}</span>
            </span>
          ))}
        </div>
      </div>

      <div
        style={{
          padding: '16px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
          gap: '12px',
        }}
      >
        {sorted.map((item) => (
          <button
            key={item.path}
            type="button"
            onClick={() => {
              if (item.type === 'dir') {
                setCwd(item.path);
              } else {
                openFileInIde(item.path);
              }
            }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '8px',
              padding: '12px',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--surface-elevated)',
              color: 'var(--text-primary)',
              textAlign: 'start',
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            {item.type === 'dir' ? (
              <Folder size={24} style={{ color: '#fbbf24' }} />
            ) : (
              <FileText size={24} style={{ color: 'var(--accent)' }} />
            )}
            <div style={{ inlineSize: '100%', minInlineSize: 0 }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {item.name}
              </div>
              <div
                style={{
                  fontSize: '0.71rem',
                  color: 'var(--text-secondary)',
                  marginBlockStart: '2px',
                }}
              >
                {item.type === 'dir'
                  ? `${Object.keys(item.children).length} items`
                  : item.language}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
