import { useState } from 'react';
import type { FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, Phone, Send } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PROFILE } from '../data/profile';

export function ContactApp() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const copyValue = async (val: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(`${message}\n\nReply to: ${email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <h2 style={{ margin: 0, fontSize: '1.12rem', fontWeight: 700 }}>Get in Touch</h2>
        <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          Open to connecting on distributed systems, backend architecture, and engineering roles.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px' }}>
        <div
          style={{
            padding: '12px',
            borderRadius: '12px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--surface-elevated)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minInlineSize: 0 }}>
            <Mail size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <div style={{ minInlineSize: 0 }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Email</div>
              <div style={{ fontSize: '0.78rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {PROFILE.email}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="os-btn"
            onClick={() => copyValue(PROFILE.email, 'email')}
            aria-label="Copy email address"
            style={{ padding: '5px 8px', flexShrink: 0 }}
          >
            {copiedField === 'email' ? <Check size={13} /> : <Copy size={13} />}
          </button>
        </div>

        <div
          style={{
            padding: '12px',
            borderRadius: '12px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--surface-elevated)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minInlineSize: 0 }}>
            <Phone size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <div style={{ minInlineSize: 0 }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Phone</div>
              <div style={{ fontSize: '0.78rem', fontWeight: 600 }}>{PROFILE.phone}</div>
            </div>
          </div>
          <button
            type="button"
            className="os-btn"
            onClick={() => copyValue(PROFILE.phone, 'phone')}
            aria-label="Copy phone number"
            style={{ padding: '5px 8px', flexShrink: 0 }}
          >
            {copiedField === 'phone' ? <Check size={13} /> : <Copy size={13} />}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="os-btn">
          <GitHubIcon size={15} />
          <span>GitHub</span>
          <ExternalLink size={12} />
        </a>
        <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="os-btn">
          <LinkedInIcon size={15} />
          <span>LinkedIn</span>
          <ExternalLink size={12} />
        </a>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          padding: '14px',
          borderRadius: '12px',
          border: '1px solid var(--border-subtle)',
          background: 'var(--surface-elevated)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label htmlFor="contact-name" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              style={{
                padding: '8px 10px',
                borderRadius: '8px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--surface-solid)',
                color: 'var(--text-primary)',
                fontFamily: 'inherit',
                fontSize: '0.84rem',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label htmlFor="contact-email" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
              Your Email
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@company.com"
              style={{
                padding: '8px 10px',
                borderRadius: '8px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--surface-solid)',
                color: 'var(--text-primary)',
                fontFamily: 'inherit',
                fontSize: '0.84rem',
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label htmlFor="contact-msg" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
            Message
          </label>
          <textarea
            id="contact-msg"
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Hi Sreehitha, loved TinyDB & the Saga Engine..."
            style={{
              padding: '8px 10px',
              borderRadius: '8px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--surface-solid)',
              color: 'var(--text-primary)',
              fontFamily: 'inherit',
              fontSize: '0.84rem',
              resize: 'vertical',
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
          <button type="submit" className="os-btn primary">
            <Send size={14} />
            <span>Open Email Draft</span>
          </button>
          {sent && (
            <span role="status" style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600 }}>
              Email client triggered — or copy {PROFILE.email} above!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
