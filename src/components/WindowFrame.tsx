import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Rnd } from 'react-rnd';
import { motion } from 'motion/react';
import { useOSStore } from '../store/useOSStore';
import type { AppId } from '../store/useOSStore';

interface WindowFrameProps {
  id: AppId;
  children: ReactNode;
}

export function WindowFrame({ id, children }: WindowFrameProps) {
  const win = useOSStore((s) => s.windows[id]);
  const activeWindowId = useOSStore((s) => s.activeWindowId);
  const focusApp = useOSStore((s) => s.focusApp);
  const closeApp = useOSStore((s) => s.closeApp);
  const minimizeApp = useOSStore((s) => s.minimizeApp);
  const toggleMaximizeApp = useOSStore((s) => s.toggleMaximizeApp);
  const updateWindowBounds = useOSStore((s) => s.updateWindowBounds);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 820 : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 820px)');
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (!win.isOpen || win.isMinimized) {
    return null;
  }

  const isActive = activeWindowId === id;

  const titleBar = (
    <div
      className="os-window-titlebar"
      onDoubleClick={() => {
        if (!isMobile) toggleMaximizeApp(id);
      }}
    >
      <div className="traffic-lights">
        <button
          type="button"
          className="traffic-btn close"
          aria-label={`Close ${win.title}`}
          onClick={(e) => {
            e.stopPropagation();
            closeApp(id);
          }}
        />
        <button
          type="button"
          className="traffic-btn minimize"
          aria-label={`Minimize ${win.title}`}
          onClick={(e) => {
            e.stopPropagation();
            minimizeApp(id);
          }}
        />
        {!isMobile && (
          <button
            type="button"
            className="traffic-btn maximize"
            aria-label={win.isMaximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleMaximizeApp(id);
            }}
          />
        )}
      </div>

      <span className="os-title-label">{win.title}</span>

      <span
        style={{
          minInlineSize: '68px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '6px',
          fontSize: '0.68rem',
          fontFamily: 'var(--font-mono)',
          fontWeight: 600,
          letterSpacing: '0.06em',
          color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
        }}
      >
        {isActive && (
          <>
            <span
              aria-hidden="true"
              style={{
                inlineSize: '7px',
                blockSize: '7px',
                borderRadius: '999px',
                background: '#5ce6a0',
                boxShadow: '0 0 8px rgba(92, 230, 160, 0.85)',
              }}
            />
            <span>ACTIVE</span>
          </>
        )}
      </span>
    </div>
  );

  if (isMobile) {
    return (
      <section
        aria-label={win.title}
        className="os-window"
        data-active={isActive}
        onClick={() => focusApp(id)}
        style={{ minBlockSize: '360px', maxBlockSize: '76dvh', flexShrink: 0 }}
      >
        {titleBar}
        <div className="os-scroll" style={{ flex: 1, minBlockSize: 0 }}>
          {children}
        </div>
      </section>
    );
  }

  if (win.isMaximized) {
    return (
      <motion.section
        aria-label={win.title}
        initial={{ opacity: 0.92, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.14 }}
        onMouseDown={() => focusApp(id)}
        style={{
          position: 'absolute',
          insetBlockStart: '12px',
          insetInlineStart: '12px',
          insetInlineEnd: '12px',
          insetBlockEnd: '92px',
          zIndex: win.zIndex,
        }}
      >
        <div className="os-window" data-active={isActive}>
          {titleBar}
          <div className="os-scroll" style={{ flex: 1, minBlockSize: 0 }}>
            {children}
          </div>
        </div>
      </motion.section>
    );
  }

  return (
    <Rnd
      bounds="parent"
      size={{ width: win.width, height: win.height }}
      position={{ x: win.x, y: win.y }}
      minWidth={340}
      minHeight={280}
      dragHandleClassName="os-window-titlebar"
      cancel=".traffic-lights"
      style={{ zIndex: win.zIndex }}
      onMouseDown={() => focusApp(id)}
      onDragStop={(_e, d) => {
        updateWindowBounds(id, { x: d.x, y: d.y });
      }}
      onResizeStop={(_e, _dir, ref, _delta, pos) => {
        updateWindowBounds(id, {
          width: parseInt(ref.style.width, 10),
          height: parseInt(ref.style.height, 10),
          x: pos.x,
          y: pos.y,
        });
      }}
    >
      <motion.section
        aria-label={win.title}
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.16 }}
        className="os-window"
        data-active={isActive}
      >
        {titleBar}
        <div className="os-scroll" style={{ flex: 1, minBlockSize: 0 }}>
          {children}
        </div>
      </motion.section>
    </Rnd>
  );
}
