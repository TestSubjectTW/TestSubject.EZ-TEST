import { useEffect, useRef } from 'react';

export default function ScanLine() {
  const lineRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !lineRef.current) return;

    let x = -2;
    let raf;

    const animate = () => {
      x += 1.2;
      if (x > window.innerWidth + 2) x = -2;
      if (lineRef.current) {
        lineRef.current.style.left = x + 'px';
      }
      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={lineRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '1px',
        height: '100vh',
        background: 'linear-gradient(to bottom, transparent, rgba(209,0,0,0.08), transparent)',
        zIndex: 1,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    />
  );
}