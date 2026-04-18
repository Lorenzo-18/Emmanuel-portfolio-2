'use client'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(40px)'
    setTimeout(() => {
      el.style.transition = 'opacity 0.9s ease, transform 0.9s ease'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }, 100)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" style={{
      minHeight: '100vh', position: 'relative',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: '0 2rem', overflow: 'hidden',
    }}>
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* Accent blob */}
      <div style={{
        position: 'absolute', right: '-10%', top: '20%',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(232,255,71,0.07) 0%, transparent 70%)',
        zIndex: 0,
      }} />

      <div ref={ref} style={{ position: 'relative', zIndex: 1, maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(232,255,71,0.08)', border: '1px solid rgba(232,255,71,0.2)',
          borderRadius: '2px', padding: '6px 14px', marginBottom: '2rem',
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', display: 'block', animation: 'blink 2s infinite' }} />
          <span style={{ fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 400 }}>
            Available for Work
          </span>
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(72px, 12vw, 160px)',
          lineHeight: 0.9,
          letterSpacing: '2px',
          marginBottom: '1rem',
        }}>
          <span style={{ display: 'block', color: 'var(--text)' }}>FULL</span>
          <span style={{ display: 'block', color: 'var(--accent)', WebkitTextStroke: '0px' }}>STACK</span>
          <span style={{ display: 'block', color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>DEVELOPER</span>
        </h1>

        <div style={{ display: 'flex', gap: '3rem', alignItems: 'flex-end', flexWrap: 'wrap', marginTop: '2.5rem' }}>
          <p style={{
            fontSize: '16px', color: 'var(--muted)', lineHeight: 1.75,
            maxWidth: '400px', fontWeight: 300,
          }}>
            My goal is not just to meet client expectations — but to exceed them. Solid technical foundation. Creative problem-solving. Exceptional results.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button onClick={() => scrollTo('portfolio')}
              style={{
                background: 'var(--accent)', color: '#000',
                border: 'none', padding: '14px 28px',
                fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '14px',
                letterSpacing: '0.5px', borderRadius: '2px', transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(232,255,71,0.25)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              View Portfolio
            </button>
            <button onClick={() => scrollTo('contact')}
              style={{
                background: 'transparent', color: 'var(--text)',
                border: '1px solid rgba(255,255,255,0.15)', padding: '14px 28px',
                fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: '14px',
                letterSpacing: '0.5px', borderRadius: '2px', transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)' }}
            >
              Contact Me
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1px', background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '2px', marginTop: '5rem',
          overflow: 'hidden',
        }}>
          {[
            { num: '05+', label: 'Projects Completed' },
            { num: '10+', label: 'Skills Mastered' },
            { num: '01+', label: 'Happy Clients' },
            { num: '02+', label: 'Years Experience' },
          ].map((s, i) => (
            <div key={i} style={{
              background: 'var(--bg2)', padding: '1.5rem',
              textAlign: 'center',
            }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '36px', color: 'var(--accent)', letterSpacing: '2px' }}>{s.num}</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '1.5px', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        color: 'var(--muted)', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase',
      }}>
        <span>Scroll</span>
        <div style={{
          width: '1px', height: '40px',
          background: 'linear-gradient(to bottom, var(--muted), transparent)',
        }} />
      </div>
    </section>
  )
}
