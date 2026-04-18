'use client'
import { useEffect, useRef } from 'react'

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
        obs.disconnect()
      }
    }, { threshold: 0.15 })
    el.style.opacity = '0'
    el.style.transform = 'translateY(40px)'
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" style={{ padding: '8rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <div ref={ref}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--accent)' }} />
          <span style={{ fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 400 }}>
            Get to Know Me
          </span>
        </div>

        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(48px, 7vw, 90px)',
          lineHeight: 0.95, letterSpacing: '2px',
          marginBottom: '4rem',
          color: 'var(--text)',
        }}>
          KNOW ME<br />
          <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.25)' }}>BETTER</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {[
              {
                label: 'Who am I?',
                text: "I'm a Full Stack Developer and Designer committed to custom solutions that surprise and delight. My passion for technology and creativity drives me to overcome challenges and take projects to the next level. My focus on design creates solutions that are both functional and visually compelling."
              },
              {
                label: 'Why choose me?',
                text: "My passion for technology has led me to continuously refine my skills and stay current with the latest trends and tools. My experience across challenging, successful projects has taught me the value of collaboration, effective communication, and creative problem-solving."
              },
              {
                label: 'Experience',
                text: "I've worked as a Full Stack developer across multiple projects — building web applications from scratch using various languages, frameworks, and databases. I collaborate closely with developers, designers, and business teams to deliver results effectively and efficiently."
              }
            ].map((item, i) => (
              <div key={i} style={{
                borderLeft: '2px solid rgba(255,255,255,0.08)',
                paddingLeft: '1.5rem',
                transition: 'border-color 0.3s',
              }}
                onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.borderColor = 'var(--accent)')}
                onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.08)')}
              >
                <h3 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '0.75rem', color: 'var(--text)' }}>{item.label}</h3>
                <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.8 }}>{item.text}</p>
              </div>
            ))}
          </div>

          {/* Right — visual card */}
          <div style={{
            background: 'var(--bg2)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '4px', padding: '2.5rem',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: 0, right: 0,
              width: '200px', height: '200px',
              background: 'radial-gradient(circle, rgba(232,255,71,0.06) 0%, transparent 70%)',
            }} />

            <div style={{ marginBottom: '2rem' }}>
              <div style={{
                width: '80px', height: '80px', borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--accent) 0%, #b8cc1a 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontSize: '28px',
                color: '#000', letterSpacing: '1px',
                marginBottom: '1.5rem',
              }}>
                EA
              </div>
              <div style={{ fontSize: '22px', fontWeight: 500, marginBottom: '4px' }}>Emmanuel Abregú</div>
              <div style={{ fontSize: '13px', color: 'var(--muted)', letterSpacing: '1px', textTransform: 'uppercase' }}>Full Stack Developer & Designer</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Location', value: 'Argentina · Remote Ready' },
                { label: 'Experience', value: '2+ Years' },
                { label: 'Specialty', value: 'Full Stack & UI Design' },
                { label: 'Status', value: 'Open to Opportunities' },
              ].map((row, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                  fontSize: '13px',
                }}>
                  <span style={{ color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', fontSize: '11px' }}>{row.label}</span>
                  <span style={{ color: row.label === 'Status' ? 'var(--accent)' : 'var(--text)', fontWeight: 400 }}>{row.value}</span>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: '1.5rem', padding: '12px 16px',
              background: 'rgba(232,255,71,0.06)', border: '1px solid rgba(232,255,71,0.15)',
              borderRadius: '2px', display: 'flex', alignItems: 'center', gap: '10px',
            }}>
              <span style={{ color: 'var(--accent)', fontSize: '20px' }}>↗</span>
              <span style={{ fontSize: '13px', color: 'var(--muted)' }}>
                Conversion rate improved by <strong style={{ color: 'var(--accent)' }}>25%</strong> on latest project
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
