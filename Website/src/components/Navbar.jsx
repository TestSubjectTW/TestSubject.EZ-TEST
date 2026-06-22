import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const location = useLocation();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-12"
      style={{
        height: '60px',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 100%)',
        backdropFilter: 'blur(2px)',
      }}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-0 group" style={{ textDecoration: 'none' }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: '#ffffff',
            textTransform: 'uppercase',
          }}
        >
          TestSubject
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: '#D10000',
            textTransform: 'uppercase',
          }}
        >
          .EZ
        </span>
      </Link>

      {/* Coordinates display */}
      <div
        className="hidden md:block absolute left-1/2 -translate-x-1/2"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '9px',
          color: 'rgba(255,255,255,0.15)',
          letterSpacing: '0.1em',
        }}
      >
        {String(mousePos.x).padStart(4, '0')} / {String(mousePos.y).padStart(4, '0')}
      </div>

      {/* Nav links */}
      <div className="flex items-center gap-8">
        <Link
          to="/script"
          className="nav-link"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            fontWeight: location.pathname === '/script' ? 600 : 400,
            letterSpacing: '0.15em',
            color: location.pathname === '/script' ? '#D10000' : '#ffffff',
          }}
        >
          Script
        </Link>
        <Link
          to="/spoofer"
          className="nav-link"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            fontWeight: location.pathname === '/spoofer' ? 600 : 400,
            letterSpacing: '0.15em',
            color: location.pathname === '/spoofer' ? '#D10000' : '#ffffff',
          }}
        >
          Spoofer
        </Link>
      </div>
    </nav>
  );
}