'use client'
import { useEffect, useRef, useState } from 'react'

const skills = [
  { name: 'React', desc: 'Reactive UI components', icon: '⚛', level: 90 },
  { name: 'MongoDB', desc: 'NoSQL DB management', icon: '🌿', level: 75 },
  { name: 'Redux', desc: 'State management', icon: '🔴', level: 80 },
  { name: 'HTML', desc: 'Semantic markup', icon: '🏷', level: 95 },
  { name: 'CSS', desc: 'Responsive styling', icon: '🎨', level: 90 },
  { name: 'JavaScript', desc: 'DOM · API requests', icon: '🟨', level: 88 },
  { name: 'Styled Comp.', desc: 'CSS-in-React', icon: '💅', level: 82 },
  { name: 'Next.js 13', desc: 'Full-stack apps', icon: '▲', level: 84 },
  { name: 'PostgreSQL', desc: 'Relational DB', icon: '🐘', level: 72 },
  { name: 'Firebase', desc: 'Realtime database', icon: '🔥', level: 70 },
  { name: 'Express', desc: 'Fast Node server', icon: '🚂', level: 78 },
  { name: 'Figma', desc: 'UI/UX design', icon: '✏️', level: 85 },
  { name: 'PHP', desc: 'Server scripting', icon: '🐘', level: 60 },
  { name: 'Laravel', desc: 'Web framework', icon: '🔺', level: 58 },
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

export default function Skills() {
  const ref = useReveal()
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <section id="skills" style={{ padding: '8rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <div ref={ref}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--accent)' }} />
          <span style={{ fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--accent)' }}>Toolkit</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 7vw, 90px)', lineHeight: 0.95, letterSpacing: '2px' }}>
            SKILLS &<br />
            <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.25)' }}>ABILITIES</span>
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--muted)', maxWidth: '300px', lineHeight: 1.7 }}>
            Familiar with modern tools and technologies. Committed to continuous improvement.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '12px' }}>
          {skills.map((skill) => (
            <div key={skill.name}
              style={{
                background: hovered === skill.name ? 'var(--bg3)' : 'var(--bg2)',
                border: `1px solid ${hovered === skill.name ? 'rgba(232,255,71,0.2)' : 'rgba(255,255,255,0.06)'}`,
                borderRadius: '4px', padding: '1.25rem',
                cursor: 'default', transition: 'all 0.25s ease',
                transform: hovered === skill.name ? 'translateY(-3px)' : 'none',
              }}
              onMouseEnter={() => setHovered(skill.name)}
              onMouseLeave={() => setHovered(null)}
            >
              <div style={{ fontSize: '22px', marginBottom: '10px' }}>{skill.icon}</div>
              <div style={{ fontSize: '14px', fontWeight: 500, marginBottom: '3px' }}>{skill.name}</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)', marginBottom: '12px', letterSpacing: '0.3px' }}>{skill.desc}</div>
              <div style={{ height: '2px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: hovered === skill.name ? `${skill.level}%` : '0%',
                  background: 'linear-gradient(90deg, var(--accent), #b8cc1a)',
                  borderRadius: '2px',
                  transition: 'width 0.6s ease',
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
