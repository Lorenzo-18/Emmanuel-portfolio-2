'use client'
import { useEffect, useRef, useState } from 'react'

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease'
        el.style.opacity = '1'; el.style.transform = 'translateY(0)'; obs.disconnect()
      }
    }, { threshold: 0.1 })
    el.style.opacity = '0'; el.style.transform = 'translateY(40px)'
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

export default function Contact() {
  const ref = useReveal()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '12px 16px',
    background: 'var(--bg)', color: 'var(--text)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '2px', fontSize: '14px',
    fontFamily: 'var(--font-body)', fontWeight: 300,
    outline: 'none', transition: 'border-color 0.2s',
  }

  return (
    <section id="contact" style={{ padding: '8rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <div ref={ref}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--accent)' }} />
          <span style={{ fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--accent)' }}>Let's Talk</span>
        </div>

        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 7vw, 90px)', lineHeight: 0.95, letterSpacing: '2px', marginBottom: '4rem' }}>
          CONTACT<br />
          <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.25)' }}>ME</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
          {/* Left */}
          <div>
            <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '2.5rem', maxWidth: '380px' }}>
              Looking for a talented, dedicated Full Stack Developer for your team? I'm ready to take on new challenges and create innovative solutions together.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
              {[
                { icon: '📍', label: 'Location', value: 'Argentina · Remote-friendly' },
                { icon: '⏱', label: 'Response time', value: 'Within 24 hours' },
                { icon: '💼', label: 'Availability', value: 'Open to opportunities' },
                { icon: '🌐', label: 'Work type', value: 'Freelance & Full-time' },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  padding: '1rem 1.25rem',
                  background: 'var(--bg2)',
                }}>
                  <span style={{ fontSize: '16px' }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>{item.label}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text)' }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div style={{
            background: 'var(--bg2)', border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '4px', padding: '2rem',
          }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <div style={{ fontSize: '48px', marginBottom: '1rem' }}>✓</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', color: 'var(--accent)', letterSpacing: '2px', marginBottom: '0.5rem' }}>MESSAGE SENT</h3>
                <p style={{ color: 'var(--muted)', fontSize: '14px' }}>I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                  <div>
                    <label style={{ fontSize: '11px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Name</label>
                    <input
                      style={inputStyle} placeholder="Your name" required
                      value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      onFocus={e => (e.target.style.borderColor = 'rgba(232,255,71,0.4)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Email</label>
                    <input
                      type="email" style={inputStyle} placeholder="your@email.com" required
                      value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      onFocus={e => (e.target.style.borderColor = 'rgba(232,255,71,0.4)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ fontSize: '11px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Phone (optional)</label>
                  <input
                    type="tel" style={inputStyle} placeholder="+1 234 567 890"
                    value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                    onFocus={e => (e.target.style.borderColor = 'rgba(232,255,71,0.4)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ fontSize: '11px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Message</label>
                  <textarea
                    style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }}
                    placeholder="Tell me about your project..."
                    required
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    onFocus={e => (e.target.style.borderColor = 'rgba(232,255,71,0.4)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                </div>

                <button type="submit" style={{
                  width: '100%', padding: '14px',
                  background: 'var(--accent)', color: '#000',
                  border: 'none', borderRadius: '2px',
                  fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '14px',
                  letterSpacing: '1px', textTransform: 'uppercase',
                  cursor: 'pointer', transition: 'opacity 0.2s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
