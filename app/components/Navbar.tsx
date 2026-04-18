'use client'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Home', 'About', 'Portfolio', 'Skills', 'Contact']

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    const el = document.getElementById(id.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '0 2rem',
        height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(10,10,10,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        transition: 'all 0.3s ease',
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '22px', letterSpacing: '2px', color: 'var(--accent)' }}>
          EA
        </div>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: '2rem' }} className="nav-links-desktop">
          {links.map(link => (
            <button key={link} onClick={() => scrollTo(link)}
              style={{
                background: 'none', border: 'none', color: 'var(--muted)',
                fontSize: '13px', letterSpacing: '1.5px', textTransform: 'uppercase',
                fontFamily: 'var(--font-body)', fontWeight: 400,
                cursor: 'pointer', transition: 'color 0.2s',
                padding: '4px 0',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
            >
              {link}
            </button>
          ))}
        </div>

        <button onClick={() => scrollTo('Contact')}
          style={{
            background: 'var(--accent)', color: '#000',
            border: 'none', padding: '8px 20px',
            fontFamily: 'var(--font-body)', fontWeight: 600,
            fontSize: '13px', letterSpacing: '0.5px',
            borderRadius: '2px', transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.8')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          Hire Me
        </button>
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
        }
      `}</style>
    </>
  )
}
