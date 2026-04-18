'use client'
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '2rem',
      maxWidth: '1100px', margin: '0 auto',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      flexWrap: 'wrap', gap: '1rem',
    }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', color: 'var(--accent)', letterSpacing: '2px' }}>
        EA
      </div>
      <p style={{ fontSize: '12px', color: 'var(--muted)', letterSpacing: '0.5px' }}>
        © {year} Emmanuel Abregú. All rights reserved.
      </p>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        {['GitHub', 'LinkedIn', 'Twitter'].map(link => (
          <a key={link} href="#" style={{
            fontSize: '12px', color: 'var(--muted)',
            textTransform: 'uppercase', letterSpacing: '1px',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)')}
            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--muted)')}
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  )
}
