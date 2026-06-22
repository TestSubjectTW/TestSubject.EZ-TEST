import { useEffect, useState } from 'react';
import WaveDotCanvas from '../components/WaveDotCanvas';

export default function Home() {
  const [brandVisible, setBrandVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setBrandVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: '#000000',
      }}
    >
      {/* Wave dot canvas */}
      <WaveDotCanvas />

      {/* Razor-thin horizon line */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: 0,
          right: 0,
          height: '1px',
          background: 'rgba(255,255,255,0.03)',
          zIndex: 2,
        }}
        aria-hidden="true"
      />

      {/* Hero content — sits above canvas */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0px',
          pointerEvents: 'none',
        }}
      >
        {/* WELCOME heading */}
        {/* Main title */}
        <div
          className="welcome-text float-title"
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 0,
            userSelect: 'none',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: 'clamp(38px, 9vw, 130px)',
              letterSpacing: '-0.02em',
              lineHeight: 0.92,
              color: '#ffffff',
              textTransform: 'uppercase',
            }}
          >
            TestSubject
          </span>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: 'clamp(38px, 9vw, 130px)',
              letterSpacing: '-0.02em',
              lineHeight: 0.92,
              color: '#D10000',
              textTransform: 'uppercase',
            }}
          >
            .EZ
          </span>
        </div>

        {/* Sub-brand */}
        <div
          className={brandVisible ? 'glitch-enter' : ''}
          style={{
            marginTop: '20px',
            opacity: brandVisible ? 1 : 0,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 600,
              fontSize: 'clamp(10px, 1.2vw, 16px)',
              letterSpacing: '0.22em',
              color: 'rgba(255,255,255,0.35)',
              textTransform: 'uppercase',
            }}
          >
            Made by Weather
          </span>
        </div>
      </div>

      {/* Corner coordinates (static) */}
      <div
        style={{
          position: 'absolute',
          top: '72px',
          left: '12px',
          fontFamily: 'var(--font-mono)',
          fontSize: '8px',
          color: 'rgba(255,255,255,0.08)',
          letterSpacing: '0.1em',
          zIndex: 4,
          lineHeight: 1.8,
        }}
        aria-hidden="true"
      >
        <div>00.000°N</div>
        <div>00.000°E</div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: '44px',
          right: '12px',
          fontFamily: 'var(--font-mono)',
          fontSize: '8px',
          color: 'rgba(255,255,255,0.08)',
          letterSpacing: '0.1em',
          zIndex: 4,
          textAlign: 'right',
          lineHeight: 1.8,
        }}
        aria-hidden="true"
      >
        <div>VER_2.0</div>
        <div>SYS_OK</div>
      </div>
    </div>
  );
}