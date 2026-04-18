'use client'
import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    id: 1,
    title: 'API Gamer',
    desc: 'Video game information platform powered by real-time APIs with search and filtering.',
    tags: ['React', 'API REST', 'CSS'],
    color: '#1a1f2e',
    accent: '#4facfe',
    emoji: '🎮',
    year: '2023',
  },
  {
    id: 2,
    title: 'Rick & Morty',
    desc: 'Character explorer with full profiles, live search, and pagination for the entire series.',
    tags: ['React', 'REST API', 'Redux'],
    color: '#1a2e1e',
    accent: '#43e97b',
    emoji: '👽',
    year: '2023',
  },
  {
    id: 3,
    title: 'AES — Health Blog',
    desc: 'Blog and information portal for a community health education nonprofit. Built during internship.',
    tags: ['Next.js', 'Node', 'MongoDB'],
    color: '#2e1a1a',
    accent: '#f093fb',
    emoji: '🏥',
    year: '2023',
  },
  {
    id: 4,
    title: 'Event Platform',
    desc: 'Event management site with configurable visual design and a user-facing admin dashboard.',
    tags: ['Next.js', 'PostgreSQL', 'Express'],
    color: '#2e2a1a',
    accent: '#fda085',
    emoji: '📅',
    year: '2023',
  },
]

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

export default function Portfolio() {
  const ref = useReveal()
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="portfolio" style={{ padding: '8rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <div ref={ref}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--accent)' }} />
          <span style={{ fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--accent)' }}>My Work</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 7vw, 90px)', lineHeight: 0.95, letterSpacing: '2px' }}>
            SELECTED<br />
            <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.25)' }}>PROJECTS</span>
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--muted)', maxWidth: '320px', lineHeight: 1.7 }}>
            A collection of work requiring both technical depth and creative thinking.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {projects.map((p) => (
            <div key={p.id}
              style={{
                background: hovered === p.id ? p.color : 'var(--bg2)',
                border: `1px solid ${hovered === p.id ? p.accent + '33' : 'rgba(255,255,255,0.06)'}`,
                borderRadius: '4px', overflow: 'hidden', cursor: 'pointer',
                transition: 'all 0.35s ease',
                transform: hovered === p.id ? 'translateY(-4px)' : 'none',
              }}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Thumbnail */}
              <div style={{
                height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: p.color, position: 'relative', overflow: 'hidden',
                borderBottom: `1px solid rgba(255,255,255,0.05)`,
              }}>
                <div style={{
                  position: 'absolute', inset: 0,
                  background: `radial-gradient(circle at 60% 40%, ${p.accent}22, transparent 70%)`,
                }} />
                <span style={{ fontSize: '48px', position: 'relative', zIndex: 1 }}>{p.emoji}</span>
                <div style={{
                  position: 'absolute', top: '12px', right: '12px',
                  fontSize: '11px', color: 'rgba(255,255,255,0.3)',
                  letterSpacing: '1px', textTransform: 'uppercase',
                }}>{p.year}</div>
              </div>

              <div style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 500 }}>{p.title}</h3>
                  <span style={{
                    fontSize: '16px', color: hovered === p.id ? p.accent : 'var(--muted)',
                    transform: hovered === p.id ? 'translate(3px,-3px)' : 'none',
                    display: 'inline-block', transition: 'all 0.3s',
                  }}>↗</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '1rem' }}>{p.desc}</p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {p.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: '11px', padding: '3px 10px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '2px', color: 'var(--muted)',
                      letterSpacing: '0.5px',
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #portfolio > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
