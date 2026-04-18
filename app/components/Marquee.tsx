'use client'
export default function Marquee() {
  const items = ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL', 'Figma', 'Redux', 'Express', 'Firebase', 'PHP', 'Laravel']
  const doubled = [...items, ...items]

  return (
    <div style={{
      overflow: 'hidden',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      padding: '1rem 0',
      background: 'var(--bg2)',
    }}>
      <div style={{
        display: 'flex', gap: '3rem',
        animation: 'marquee 20s linear infinite',
        width: 'max-content',
      }}>
        {doubled.map((item, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-display)',
            fontSize: '14px', letterSpacing: '3px',
            color: i % 2 === 0 ? 'var(--muted)' : 'var(--accent)',
            whiteSpace: 'nowrap',
          }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
