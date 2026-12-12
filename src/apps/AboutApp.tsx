import { ArrowRight, Briefcase, Cpu, FileText, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PROFILE, SKILL_GROUPS } from '../data/profile';
import { useOSStore } from '../store/useOSStore';

export function AboutApp() {
  const openApp = useOSStore((s) => s.openApp);

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
        <div
          aria-hidden="true"
          style={{
            inlineSize: '58px',
            blockSize: '58px',
            borderRadius: '16px',
            display: 'grid',
            placeItems: 'center',
            fontWeight: 800,
            fontSize: '1.25rem',
            letterSpacing: '-0.02em',
            background: 'linear-gradient(135deg, var(--accent), #8b5cf6)',
            color: '#ffffff',
            boxShadow: '0 10px 24px rgba(56, 189, 248, 0.25)',
            flexShrink: 0,
          }}
        >
          {PROFILE.initials}
        </div>

        <div style={{ minInlineSize: 0, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <h1 style={{ margin: 0, fontSize: '1.28rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
              {PROFILE.name}
            </h1>
            <span className="os-chip">IBM • Systems &amp; Backend</span>
          </div>
          <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {PROFILE.title} — {PROFILE.subtitle}
          </p>
          <p
            style={{
              margin: '4px 0 0',
              fontSize: '0.78rem',
              color: 'var(--text-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <MapPin size={13} aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </p>
        </div>
      </div>

      <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-primary)' }}>
        {PROFILE.summary}
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
          gap: '10px',
        }}
      >
        {PROFILE.quickStats.map((stat) => (
          <div
            key={stat.label}
            style={{
              padding: '10px 12px',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--surface-elevated)',
            }}
          >
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
              {stat.label}
            </div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBlockStart: '3px' }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        <button type="button" className="os-btn primary" onClick={() => openApp('projects')}>
          <Cpu size={15} />
          <span>Explore Projects</span>
          <ArrowRight size={14} />
        </button>
        <button type="button" className="os-btn" onClick={() => openApp('experience')}>
          <Briefcase size={15} />
          <span>Experience</span>
        </button>
        <button type="button" className="os-btn" onClick={() => openApp('resume')}>
          <FileText size={15} />
          <span>Resume</span>
        </button>
        <button type="button" className="os-btn" onClick={() => openApp('contact')}>
          <Mail size={15} />
          <span>Contact</span>
        </button>
      </div>

      <div
        style={{
          padding: '12px 14px',
          borderRadius: '12px',
          border: '1px solid var(--border-subtle)',
          background: 'var(--surface-elevated)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
          Core Stack
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {SKILL_GROUPS.slice(0, 3).map((group) => (
            <div key={group.category} style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.76rem', fontWeight: 600, minInlineSize: '122px', color: 'var(--text-secondary)' }}>
                {group.category}:
              </span>
              {group.items.map((item) => (
                <span
                  key={item}
                  style={{
                    fontSize: '0.74rem',
                    fontFamily: 'var(--font-mono)',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    background: 'var(--surface-solid)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', fontSize: '0.8rem' }}>
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}
        >
          <GitHubIcon size={14} />
          <span>{PROFILE.githubHandle}</span>
        </a>
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}
        >
          <LinkedInIcon size={14} />
          <span>{PROFILE.linkedinHandle}</span>
        </a>
      </div>
    </div>
  );
}
