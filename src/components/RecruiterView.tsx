import {
  Briefcase,
  Code2,
  Cpu,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Monitor,
  Printer,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { EXPERIENCES, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/profile';
import { useOSStore } from '../store/useOSStore';

export function RecruiterView() {
  const { setViewMode, selectProject, openFileInIde } = useOSStore();

  return (
    <main
      className="os-scroll"
      style={{
        flex: 1,
        minBlockSize: 0,
        padding: '28px 20px 64px',
      }}
    >
      <div
        style={{
          maxInlineSize: '940px',
          marginInline: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}
      >
        {/* Hero */}
        <section
          style={{
            padding: '24px',
            borderRadius: '16px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--surface)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '14px', flexWrap: 'wrap' }}>
            <div>
              <span className="os-chip">{PROFILE.title}</span>
              <h1 style={{ margin: '8px 0 4px', fontSize: '1.8rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                {PROFILE.name}
              </h1>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                {PROFILE.subtitle} •{' '}
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={14} /> {PROFILE.location}
                </span>
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button type="button" className="os-btn primary" onClick={() => setViewMode('os')}>
                <Monitor size={15} />
                <span>Launch Interactive OS</span>
              </button>
              <button type="button" className="os-btn" onClick={() => window.print()}>
                <Printer size={15} />
                <span>Print Resume</span>
              </button>
            </div>
          </div>

          <p style={{ margin: 0, lineHeight: 1.65, fontSize: '0.95rem' }}>{PROFILE.summary}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '0.85rem' }}>
            <a href={`mailto:${PROFILE.email}`} className="os-btn">
              <Mail size={14} />
              <span>{PROFILE.email}</span>
            </a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="os-btn">
              <GitHubIcon size={14} />
              <span>{PROFILE.githubHandle}</span>
              <ExternalLink size={12} />
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="os-btn">
              <LinkedInIcon size={14} />
              <span>{PROFILE.linkedinHandle}</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </section>

        {/* Projects */}
        <section aria-labelledby="recruiter-projects" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cpu size={18} style={{ color: 'var(--accent)' }} />
            <h2 id="recruiter-projects" style={{ margin: 0, fontSize: '1.2rem' }}>
              Featured Engineering Projects
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(275px, 1fr))', gap: '14px' }}>
            {PROJECTS.map((proj) => (
              <article
                key={proj.id}
                style={{
                  padding: '18px',
                  borderRadius: '14px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{proj.name}</h3>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBlockStart: '2px' }}>
                    {proj.subtitle}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '2px 7px',
                        borderRadius: '6px',
                        background: 'var(--surface-elevated)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ul style={{ margin: 0, paddingInlineStart: '18px', fontSize: '0.83rem', lineHeight: 1.5, flex: 1 }}>
                  {proj.bullets.slice(0, 3).map((b) => (
                    <li key={b} style={{ marginBlockEnd: '4px' }}>
                      {b}
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingBlockStart: '4px' }}>
                  <button
                    type="button"
                    className="os-btn primary"
                    onClick={() => selectProject(proj.id)}
                    style={{ padding: '6px 10px', fontSize: '0.76rem' }}
                  >
                    Interactive Demo
                  </button>
                  <button
                    type="button"
                    className="os-btn"
                    onClick={() => openFileInIde(proj.ideFile)}
                    style={{ padding: '6px 10px', fontSize: '0.76rem' }}
                  >
                    <Code2 size={13} />
                    <span>Code Spec</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section aria-labelledby="recruiter-exp" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Briefcase size={18} style={{ color: 'var(--accent)' }} />
            <h2 id="recruiter-exp" style={{ margin: 0, fontSize: '1.2rem' }}>
              Experience
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                style={{
                  padding: '16px 18px',
                  borderRadius: '14px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--surface)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <h3 style={{ margin: 0, fontSize: '1rem' }}>
                    {exp.role} <span style={{ color: 'var(--accent)' }}>@ {exp.company}</span>
                  </h3>
                  <span className="os-chip">{exp.period}</span>
                </div>
                <ul style={{ margin: '8px 0 0', paddingInlineStart: '18px', fontSize: '0.86rem', lineHeight: 1.55 }}>
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '14px',
          }}
        >
          <div
            style={{
              padding: '16px 18px',
              borderRadius: '14px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--surface)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBlockEnd: '10px' }}>
              <GraduationCap size={18} style={{ color: 'var(--accent)' }} />
              <h2 style={{ margin: 0, fontSize: '1.08rem' }}>Education</h2>
            </div>
            <div style={{ fontWeight: 700 }}>{PROFILE.education.institution}</div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBlockStart: '4px' }}>
              {PROFILE.education.degree} • CGPA: {PROFILE.education.cgpa}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBlockStart: '2px' }}>
              {PROFILE.education.period} • {PROFILE.education.location}
            </div>
          </div>

          <div
            style={{
              padding: '16px 18px',
              borderRadius: '14px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--surface)',
            }}
          >
            <h2 style={{ margin: '0 0 10px', fontSize: '1.08rem' }}>Technical Skills</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem' }}>
              {SKILL_GROUPS.map((grp) => (
                <div key={grp.category}>
                  <strong>{grp.category}:</strong>{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>{grp.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
