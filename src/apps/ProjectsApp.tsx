import { useState } from 'react';
import { CheckCircle2, Code2, Cpu, Play, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import { PROJECTS } from '../data/profile';
import { useOSStore } from '../store/useOSStore';

interface SimStep {
  label: string;
  detail: string;
  status: 'ok' | 'warn' | 'fix';
}

const SIMULATIONS: Record<'tinydb' | 'saga' | 'vulfix', { title: string; button: string; steps: SimStep[] }> = {
  tinydb: {
    title: 'Crash-Recovery Simulator (ARIES WAL)',
    button: 'Simulate Crash & WAL Recovery',
    steps: [
      { label: '1. Active Txn', detail: 'TXN #42 updates page_id=19 (LSN 1084), writes WAL record', status: 'ok' },
      { label: '2. Sudden Crash', detail: 'Simulated power loss mid-flush → torn page detected via CRC32', status: 'warn' },
      { label: '3. ARIES Redo', detail: 'Replays committed WAL frames where pageLSN < record.lsn', status: 'ok' },
      { label: '4. ARIES Undo', detail: 'Rolls back uncommitted TXN #42 → 0 bytes corrupted, 0 data lost', status: 'fix' },
    ],
  },
  saga: {
    title: 'Saga Compensation & Claim Trace',
    button: 'Simulate Settlement Failure',
    steps: [
      { label: '1. Claim Task', detail: 'FOR UPDATE SKIP LOCKED claims batch (fencing_token=91, 0 duplicates)', status: 'ok' },
      { label: '2. Reserve Funds', detail: 'Payment service debits settlement account via outbox event', status: 'ok' },
      { label: '3. Downstream Fail', detail: 'Ledger verification times out → lease expires cleanly', status: 'warn' },
      { label: '4. Compensate', detail: 'Saga compensator reverses debit & skips dependent DAG nodes', status: 'fix' },
    ],
  },
  vulfix: {
    title: 'Local-LLM Vulnerability Triage Flow',
    button: 'Run Gemma-3-1B Triage Demo',
    steps: [
      { label: '1. Trivy Scan', detail: 'Ingests CVE-2025-XXXX in transitive dependency from CI pipeline', status: 'ok' },
      { label: '2. Gemma-3-1B', detail: 'Analyzes call-site reachability → classifies as TRUE_POSITIVE', status: 'warn' },
      { label: '3. Rationale', detail: 'Generates concise exploitability summary & safe target version', status: 'ok' },
      { label: '4. Git API PR', detail: 'Opens automated remediation PR with pinned dependency upgrade', status: 'fix' },
    ],
  },
};

export function ProjectsApp() {
  const activeProjectId = useOSStore((s) => s.activeProjectId);
  const selectProject = useOSStore((s) => s.selectProject);
  const openFileInIde = useOSStore((s) => s.openFileInIde);

  const [simStepCount, setSimStepCount] = useState<Record<string, number>>({
    tinydb: 4,
    saga: 4,
    vulfix: 4,
  });

  const project = PROJECTS.find((p) => p.id === activeProjectId) ?? PROJECTS[0];
  const sim = SIMULATIONS[project.id];
  const visibleSteps = simStepCount[project.id] ?? 4;

  const runSimulation = () => {
    setSimStepCount((prev) => ({ ...prev, [project.id]: 1 }));
    [2, 3, 4].forEach((step, idx) => {
      window.setTimeout(() => {
        setSimStepCount((prev) => ({ ...prev, [project.id]: step }));
      }, (idx + 1) * 320);
    });
  };

  const renderProjIcon = (id: string) => {
    if (id === 'tinydb') return <Cpu size={15} />;
    if (id === 'saga') return <Workflow size={15} />;
    return <ShieldCheck size={15} />;
  };

  return (
    <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Project Tabs */}
      <div
        role="tablist"
        aria-label="Featured projects"
        style={{
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBlockEnd: '12px',
        }}
      >
        {PROJECTS.map((item) => {
          const selected = item.id === project.id;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => selectProject(item.id)}
              className={selected ? 'os-btn primary' : 'os-btn'}
              style={{ padding: '7px 13px', fontSize: '0.82rem' }}
            >
              {renderProjIcon(item.id)}
              <span>{item.id === 'saga' ? 'Saga Engine' : item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Header + CTA */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 700 }}>{project.name}</h2>
          <p style={{ margin: '3px 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {project.subtitle}
          </p>
        </div>

        <button
          type="button"
          className="os-btn"
          onClick={() => openFileInIde(project.ideFile)}
        >
          <Code2 size={15} />
          <span>View Spec in IDE</span>
        </button>
      </div>

      {/* Stack Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {project.stack.map((tech) => (
          <span
            key={tech}
            style={{
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              padding: '3px 9px',
              borderRadius: '999px',
              background: 'var(--surface-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Metrics Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
          gap: '10px',
        }}
      >
        {project.metrics.map((m) => (
          <div
            key={m.label}
            style={{
              padding: '10px 12px',
              borderRadius: '11px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--surface-elevated)',
            }}
          >
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{m.label}</div>
            <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--accent)', marginBlockStart: '2px' }}>
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Simulator */}
      <div
        style={{
          padding: '14px',
          borderRadius: '12px',
          border: '1px solid color-mix(in srgb, var(--accent) 30%, var(--border-subtle))',
          background: 'color-mix(in srgb, var(--accent) 6%, var(--surface-elevated))',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontSize: '0.84rem', fontWeight: 700 }}>
            <Sparkles size={15} style={{ color: 'var(--accent)' }} />
            <span>{sim.title}</span>
          </div>
          <button type="button" className="os-btn primary" onClick={runSimulation} style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
            <Play size={13} />
            <span>{sim.button}</span>
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))', gap: '8px' }}>
          {sim.steps.slice(0, visibleSteps).map((step) => {
            const borderCol =
              step.status === 'warn'
                ? 'rgba(245, 158, 11, 0.5)'
                : step.status === 'fix'
                  ? 'rgba(16, 185, 129, 0.5)'
                  : 'var(--border-subtle)';
            return (
              <div
                key={step.label}
                style={{
                  padding: '9px 10px',
                  borderRadius: '9px',
                  border: `1px solid ${borderCol}`,
                  background: 'var(--surface-solid)',
                  fontSize: '0.76rem',
                }}
              >
                <div style={{ fontWeight: 700, marginBlockEnd: '3px' }}>{step.label}</div>
                <div style={{ color: 'var(--text-secondary)', lineHeight: 1.4 }}>{step.detail}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Engineering Highlights */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h3 style={{ margin: 0, fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Engineering Details
        </h3>
        <ul style={{ margin: 0, paddingInlineStart: '18px', display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '0.87rem', lineHeight: 1.55 }}>
          {project.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>

      {/* Architecture Layers */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <h3 style={{ margin: 0, fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Pipeline Layers
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {project.architecture.map((layer) => (
            <div
              key={layer}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '7px 10px',
                borderRadius: '8px',
                background: 'var(--surface-elevated)',
                border: '1px solid var(--border-subtle)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
              }}
            >
              <CheckCircle2 size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              <span>{layer}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
