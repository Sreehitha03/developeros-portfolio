import { useState } from 'react';
import { Check, Copy, FileCode2, Pencil, RotateCcw } from 'lucide-react';
import { getAllFiles, getNodeAtPath } from '../data/vfs';
import { useOSStore } from '../store/useOSStore';

function renderHighlightedLine(line: string, lang: string) {
  const trimmed = line.trimStart();
  if (
    (lang === 'cpp' || lang === 'java') &&
    (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*'))
  ) {
    return <span style={{ color: '#64748b', fontStyle: 'italic' }}>{line}</span>;
  }
  if (lang === 'python' && trimmed.startsWith('#')) {
    return <span style={{ color: '#64748b', fontStyle: 'italic' }}>{line}</span>;
  }
  if (lang === 'markdown' && trimmed.startsWith('#')) {
    return <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{line}</span>;
  }
  return <span>{line || ' '}</span>;
}

export function CodeIdeApp() {
  const activeIdeFile = useOSStore((s) => s.activeIdeFile);
  const openFileInIde = useOSStore((s) => s.openFileInIde);

  const allFiles = getAllFiles();
  const node = getNodeAtPath(activeIdeFile);
  const currentFile = node && node.type === 'file' ? node : allFiles[0];

  const [edits, setEdits] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  const text = edits[currentFile.path] ?? currentFile.content;
  const lines = text.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  return (
    <div style={{ display: 'flex', blockSize: '100%', minBlockSize: '360px' }}>
      {/* Explorer Sidebar */}
      <aside
        aria-label="IDE file explorer"
        className="os-scroll"
        style={{
          inlineSize: '215px',
          flexShrink: 0,
          borderInlineEnd: '1px solid var(--border-subtle)',
          background: 'var(--surface-elevated)',
          padding: '10px 8px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}
      >
        <div
          style={{
            fontSize: '0.7rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--text-secondary)',
            padding: '2px 8px 6px',
          }}
        >
          Workspace Files
        </div>
        {allFiles.map((file) => {
          const active = file.path === currentFile.path;
          const shortPath = file.path.replace('/home/sreehitha/', '');
          return (
            <button
              key={file.path}
              type="button"
              onClick={() => openFileInIde(file.path)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '6px 8px',
                borderRadius: '8px',
                border: 'none',
                background: active ? 'var(--accent-soft)' : 'transparent',
                color: active ? 'var(--accent)' : 'var(--text-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                textAlign: 'start',
                cursor: 'pointer',
                minInlineSize: 0,
              }}
              title={shortPath}
            >
              <FileCode2 size={14} style={{ flexShrink: 0 }} />
              <span
                style={{
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {shortPath}
              </span>
            </button>
          );
        })}
      </aside>

      {/* Code Pane */}
      <div style={{ flex: 1, minInlineSize: 0, display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            padding: '8px 12px',
            borderBottom: '1px solid var(--border-subtle)',
            background: 'var(--surface-solid)',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ minInlineSize: 0 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 600 }}>
              {currentFile.path.replace('/home/sreehitha', '~')}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
              {currentFile.description}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <button
              type="button"
              className="os-btn"
              onClick={() => setEditing((v) => !v)}
              style={{ padding: '4px 9px', fontSize: '0.74rem' }}
            >
              <Pencil size={13} />
              <span>{editing ? 'Read View' : 'Edit Scratch'}</span>
            </button>

            {edits[currentFile.path] !== undefined && (
              <button
                type="button"
                className="os-btn"
                onClick={() =>
                  setEdits((prev) => {
                    const copy = { ...prev };
                    delete copy[currentFile.path];
                    return copy;
                  })
                }
                style={{ padding: '4px 9px', fontSize: '0.74rem' }}
              >
                <RotateCcw size={13} />
                <span>Revert</span>
              </button>
            )}

            <button
              type="button"
              className="os-btn"
              onClick={handleCopy}
              style={{ padding: '4px 9px', fontSize: '0.74rem' }}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {editing ? (
          <textarea
            aria-label={`Edit ${currentFile.name}`}
            value={text}
            onChange={(e) => setEdits((prev) => ({ ...prev, [currentFile.path]: e.target.value }))}
            className="os-scroll"
            spellCheck={false}
            style={{
              flex: 1,
              inlineSize: '100%',
              border: 'none',
              padding: '14px',
              background: 'var(--surface-solid)',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              lineHeight: 1.55,
              resize: 'none',
              outline: 'none',
            }}
          />
        ) : (
          <div
            className="os-scroll"
            style={{
              flex: 1,
              padding: '12px 0',
              background: 'var(--surface-solid)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              lineHeight: 1.55,
            }}
          >
            {lines.map((line, i) => (
              <div
                key={`${i}-${line.slice(0, 12)}`}
                style={{
                  display: 'flex',
                  padding: '0 14px',
                  gap: '14px',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    inlineSize: '28px',
                    flexShrink: 0,
                    textAlign: 'end',
                    color: 'var(--text-secondary)',
                    opacity: 0.65,
                    userSelect: 'none',
                  }}
                >
                  {i + 1}
                </span>
                <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word', flex: 1 }}>
                  {renderHighlightedLine(line, currentFile.language)}
                </pre>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
