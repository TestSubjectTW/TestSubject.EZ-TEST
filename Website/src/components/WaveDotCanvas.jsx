import { useEffect, useRef } from 'react';

export default function WaveDotCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const animFrameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width, height;
    let dpr = 1;
    let time = 0;

    // 3D grid params
    const COLS = 40;
    const ROWS = 26;
    const DOT_COLOR = '90, 90, 90';

    // Perspective projection settings
    const FOCAL = 720;
    const GRID_W = 2200;
    const GRID_H = 1800;
    const CAM_Y = -520;
    const CAM_Z = -200;
    const TILT = 0.5;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function handleMouseMove(e) {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    }

    // Project a 3D point to 2D screen coords
    function project(x3, y3, z3) {
      // Apply perspective divide
      const zp = z3 - CAM_Z;
      if (zp <= 0) return null;
      const scale = FOCAL / zp;
      const sx = width / 2 + x3 * scale;
      const sy = height / 2 + (y3 - CAM_Y) * scale;
      return { sx, sy, scale };
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      const speed = prefersReducedMotion ? 0.0008 : 0.0032;
      time += speed;

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      const projected = [];

      for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
          const gx = (col / (COLS - 1) - 0.5) * GRID_W;
          const gz_base = (row / (ROWS - 1)) * GRID_H + 300;

          // Smoother layered waves — gentler, ocean-like
          const wave1 = Math.sin(col * 0.32 + time * 1.8) * 48;
          const wave2 = Math.cos(row * 0.4 + time * 1.3 + col * 0.12) * 34;
          const wave3 = Math.sin((col + row) * 0.18 + time * 0.9) * 22;
          const wave4 = Math.cos(col * 0.15 - row * 0.2 + time * 0.6) * 16;

          // Smoother mouse ripple with soft falloff
          const screenFracX = col / (COLS - 1);
          const screenFracY = row / (ROWS - 1);
          const mdx = screenFracX * width - mx;
          const mdy = screenFracY * height * 0.6 + height * 0.3 - my;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          const mInfluence = Math.max(0, 1 - mdist / 260) ** 1.6;
          const mouseWave = mInfluence * Math.sin(mdist * 0.03 - time * 4.5) * 52;

          const gy = wave1 + wave2 + wave3 + wave4 + mouseWave;

          const gy_tilted = gy * Math.cos(TILT) - gz_base * Math.sin(TILT) * 0.18;
          const gz_tilted = gz_base + gy * Math.sin(TILT) * 0.15;

          const p = project(gx, gy_tilted, gz_tilted);
          if (!p) continue;

          const dotR = Math.max(0.5, p.scale * 2.6);

          // Cleaner opacity: smooth depth fade + gentle wave highlight
          const waveNorm = (wave1 + wave2 + wave3 + wave4) / 120;
          const depthFade = Math.min(1, p.scale * 3.2);
          const opacity = (0.16 + (waveNorm + 1) * 0.18 + mInfluence * 0.5) * depthFade;

          projected.push({ sx: p.sx, sy: p.sy, r: dotR, opacity, depth: gz_tilted });
        }
      }

      projected.sort((a, b) => b.depth - a.depth);

      for (const d of projected) {
        if (d.opacity <= 0.01) continue;
        ctx.beginPath();
        ctx.arc(d.sx, d.sy, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${DOT_COLOR}, ${Math.min(d.opacity, 0.85)})`;
        ctx.fill();
      }

      animFrameRef.current = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 1 }}
      aria-hidden="true"
    />
  );
}