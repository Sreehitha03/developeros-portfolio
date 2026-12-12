import { Briefcase, GraduationCap, Layers } from 'lucide-react';
import { EXPERIENCES, PROFILE, SKILL_GROUPS } from '../data/profile';

export function ExperienceApp() {
  return (
    <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <section aria-labelledby="exp-heading" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Briefcase size={17} style={{ color: 'var(--accent)' }} />
          <h2 id="exp-heading" style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>
            Work Experience
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              style={{
                padding: '14px',
                borderRadius: '12px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--surface-elevated)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px', flexWrap: 'wrap' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 700 }}>
                    {exp.role} <span style={{ color: 'var(--accent)' }}>@ {exp.company}</span>
                  </h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBlockStart: '2px' }}>
                    {exp.highlight} • {exp.location}
                  </div>
                </div>
                <span className="os-chip">{exp.period}</span>
              </div>

              <ul style={{ margin: '2px 0', paddingInlineStart: '18px', fontSize: '0.85rem', lineHeight: 1.55, display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {exp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)',
                      padding: '2px 8px',
                      borderRadius: '6px',
                      background: 'var(--surface-solid)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="edu-heading" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <GraduationCap size={17} style={{ color: 'var(--accent)' }} />
          <h2 id="edu-heading" style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>
            Education
          </h2>
        </div>

        <div
          style={{
            padding: '14px',
            borderRadius: '12px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--surface-elevated)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div style={{ fontSize: '0.96rem', fontWeight: 700 }}>{PROFILE.education.institution}</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBlockStart: '2px' }}>
              {PROFILE.education.degree} • {PROFILE.education.location}
            </div>
          </div>
          <div style={{ textAlign: 'end' }}>
            <div className="os-chip">CGPA: {PROFILE.education.cgpa}</div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginBlockStart: '4px' }}>
              {PROFILE.education.period}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="skills-heading" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Layers size={17} style={{ color: 'var(--accent)' }} />
          <h2 id="skills-heading" style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>
            Technical Skills
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
          {SKILL_GROUPS.map((grp) => (
            <div
              key={grp.category}
              style={{
                padding: '12px',
                borderRadius: '12px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--surface-elevated)',
              }}
            >
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)', marginBlockEnd: '8px' }}>
                {grp.category}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {grp.items.map((item) => (
                  <span
                    key={item}
                    style={{
                      fontSize: '0.74rem',
                      fontFamily: 'var(--font-mono)',
                      padding: '2px 7px',
                      borderRadius: '6px',
                      background: 'var(--surface-solid)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
