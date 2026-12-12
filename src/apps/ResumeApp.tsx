import { Printer } from 'lucide-react';
import { EXPERIENCES, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/profile';

export function ResumeApp() {
  return (
    <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          Clean one-page resume view
        </span>
        <button type="button" className="os-btn primary" onClick={() => window.print()}>
          <Printer size={14} />
          <span>Print / Save PDF</span>
        </button>
      </div>

      <article
        style={{
          padding: '22px',
          borderRadius: '12px',
          border: '1px solid var(--border-subtle)',
          background: 'var(--surface-solid)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <header style={{ borderBottom: '1px solid var(--border-subtle)', paddingBlockEnd: '12px' }}>
          <h1 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 700, letterSpacing: '0.02em' }}>
            {PROFILE.name.toUpperCase()}
          </h1>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBlockStart: '4px' }}>
            {PROFILE.location}
          </div>
          <div style={{ fontSize: '0.8rem', marginBlockStart: '6px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <span>{PROFILE.phone}</span>
            <a href={`mailto:${PROFILE.email}`} style={{ color: 'var(--accent)', textDecoration: 'none' }}>
              {PROFILE.email}
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
              {PROFILE.linkedinHandle}
            </a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
              {PROFILE.githubHandle}
            </a>
          </div>
        </header>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h2 style={{ margin: 0, fontSize: '0.92rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent)' }}>
            Experience
          </h2>
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                <strong style={{ fontSize: '0.9rem' }}>
                  {exp.role} — {exp.company}
                </strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  {exp.period} • {exp.location}
                </span>
              </div>
              <ul style={{ margin: 0, paddingInlineStart: '18px', fontSize: '0.82rem', lineHeight: 1.5 }}>
                {exp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h2 style={{ margin: 0, fontSize: '0.92rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent)' }}>
            Projects
          </h2>
          {PROJECTS.map((proj) => (
            <div key={proj.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                <strong style={{ fontSize: '0.9rem' }}>
                  {proj.name} — {proj.subtitle}
                </strong>
                <span style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                  {proj.stack.join(', ')}
                </span>
              </div>
              <ul style={{ margin: 0, paddingInlineStart: '18px', fontSize: '0.82rem', lineHeight: 1.5 }}>
                {proj.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <h2 style={{ margin: 0, fontSize: '0.92rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent)' }}>
            Education
          </h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px', fontSize: '0.84rem' }}>
            <div>
              <strong>{PROFILE.education.institution}</strong> — {PROFILE.education.degree} (CGPA: {PROFILE.education.cgpa})
            </div>
            <span style={{ color: 'var(--text-secondary)' }}>
              {PROFILE.education.period} • {PROFILE.education.location}
            </span>
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <h2 style={{ margin: 0, fontSize: '0.92rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent)' }}>
            Technical Skills
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.82rem' }}>
            {SKILL_GROUPS.map((g) => (
              <div key={g.category}>
                <strong>{g.category}:</strong> {g.items.join(', ')}
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
