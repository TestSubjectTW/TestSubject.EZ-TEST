import { useEffect, useState } from 'react';

export default function Footer() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const utc = now.toUTCString().split(' ').slice(4, 5)[0];
      setTime(utc + ' UTC');
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer
      className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between px-8 md:px-12"
      style={{
        height: '36px',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 100%)',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '9px',
          color: 'rgba(255,255,255,0.2)',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}
      >
        TestSubject<span style={{ color: '#D10000' }}>.EZ</span>
      </span>

      <div className="flex items-center gap-3">
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '9px',
            color: 'rgba(255,255,255,0.18)',
            letterSpacing: '0.1em',
          }}
        >
          {time}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '9px',
            color: 'rgba(255,255,255,0.18)',
            letterSpacing: '0.1em',
          }}
        >
          ·
        </span>
        <div className="flex items-center gap-1.5">
          <div
            className="pulse-dot"
            style={{
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              background: '#D10000',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '9px',
              color: 'rgba(255,255,255,0.18)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Status: Operational
          </span>
        </div>
      </div>
    </footer>
  );
}