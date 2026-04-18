'use client'
import { useEffect, useRef } from 'react'

const items = [
  { year: '2023', title: 'AES — Health Education', desc: 'Internship at Soy Henry. Built a blog and info portal for a community health nonprofit.' },
  { year: '2023', title: 'API Gamer', desc: 'Connected to real-time gaming APIs to display live data, search results, and game metadata.' },
  { year: '2023', title: 'Rick & Morty Explorer', desc: 'Built a character explorer app with pagination, filters, and a polished UI.' },
  { year: '2023', title: 'Event Platform', desc: 'Designed and developed an event management site with a configurable user dashboard.' },
  { year: '2024', title: 'Next challenge', desc: 'Continuously learning, building, and looking for the next great project to contribute to.' },
  { year: '→ Now', title: 'Open to opportunities', desc: "Ready for full-time roles, freelance, or collaborative projects. Let's build something together.", highlight: true },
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

export default function Experience() {
  const ref = useReveal()

  return (
    <section id="experience" style={{ padding: '8rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <div ref={ref}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--accent)' }} />
          <span style={{ fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--accent)' }}>Track Record</span>
        </div>

        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 7vw, 90px)', lineHeight: 0.95, letterSpacing: '2px', marginBottom: '4rem' }}>
          EXPERIENCE<br />
          <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.25)' }}>TIMELINE</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          <div style={{ position: 'relative' }}>
            {/* Vertical line */}
            <div style={{
              position: 'absolute', left: '70px', top: 0, bottom: 0,
              width: '1px', background: 'rgba(255,255,255,0.06)',
            }} />

            {items.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '1.5rem', marginBottom: '2.5rem', position: 'relative' }}>
                <div style={{
                  width: '70px', flexShrink: 0,
                  fontSize: '11px', color: item.highlight ? 'var(--accent)' : 'var(--muted)',
                  paddingTop: '2px', textAlign: 'right', letterSpacing: '0.5px',
                  fontWeight: item.highlight ? 500 : 300,
                }}>{item.year}</div>

                <div style={{
                  width: '10px', height: '10px', borderRadius: '50%', flexShrink: 0,
                  background: item.highlight ? 'var(--accent)' : 'var(--bg)',
                  border: `1px solid ${item.highlight ? 'var(--accent)' : 'rgba(255,255,255,0.2)'}`,
                  marginTop: '4px', position: 'relative', zIndex: 1,
                  boxShadow: item.highlight ? '0 0 12px rgba(232,255,71,0.4)' : 'none',
                }} />

                <div style={{ flex: 1 }}>
                  <h4 style={{
                    fontSize: '15px', fontWeight: 500, marginBottom: '5px',
                    color: item.highlight ? 'var(--accent)' : 'var(--text)',
                  }}>{item.title}</h4>
                  <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right panel */}
          <div style={{
            background: 'var(--bg2)', border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '4px', padding: '2rem', alignSelf: 'start',
          }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '36px', letterSpacing: '2px', marginBottom: '1.5rem', color: 'var(--accent)' }}>
              2 YEARS
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
              With experience across web development projects and an internship at a community organization, I've developed the skills to work in teams and meet high-quality standards in every project.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Team collaboration', val: 90 },
                { label: 'Frontend development', val: 88 },
                { label: 'Backend development', val: 78 },
                { label: 'UI / UX design', val: 82 },
              ].map((skill, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}>
                    <span style={{ color: 'var(--muted)', letterSpacing: '0.5px' }}>{skill.label}</span>
                    <span style={{ color: 'var(--accent)' }}>{skill.val}%</span>
                  </div>
                  <div style={{ height: '3px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', width: `${skill.val}%`,
                      background: 'linear-gradient(90deg, var(--accent), #b8cc1a)',
                      borderRadius: '2px',
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #experience > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
