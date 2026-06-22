const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { useState } from 'react';
import { motion } from 'framer-motion';
import DecryptText from '../components/DecryptText';

const SCRIPT = `loadstring(game:HttpGet("https://pastebin.com/raw/hjJcj13c"))()`;

const features = [
{
  id: '01',
  title: 'INJECTION LOGIC',
  description: 'Advanced process injection via kernel-level interfaces. Undetected by conventional scanning heuristics.'
},
{
  id: '02',
  title: 'LATENCY REDUCTION',
  description: 'Sub-millisecond execution cycles. Direct memory writes bypass interpreter overhead entirely.'
},
{
  id: '03',
  title: 'ANTI-DETECTION LAYER',
  description: 'Polymorphic signature obfuscation. Adaptive camouflage against behavioral analysis engines.'
},
{
  id: '04',
  title: 'EXECUTION STABILITY',
  description: 'Fault-tolerant runtime. Automatic thread recovery with zero crash signatures.'
},
{
  id: '05',
  title: 'REMOTE UPDATES',
  description: 'Live code delta pushes. Your instance updates without re-injection or downtime.'
},
{
  id: '06',
  title: 'HARDWARE BINDING',
  description: 'Single-license hardware lock. HWID-bound deployment ensures distribution integrity.'
}];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1], delay },
});

export default function Script() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SCRIPT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#000000',
        paddingTop: '60px',
        paddingBottom: '60px'
      }}>

      {/* Script block */}
      <motion.div {...fadeUp(0.05)} style={{ padding: '64px 48px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <motion.div
          {...fadeUp(0.1)}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '18px',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'baseline',
            gap: 0,
          }}
        >
          <span style={{ color: '#ffffff', fontFamily: 'var(--font-display)', fontWeight: 900 }}>TestSubject</span>
          <span style={{ color: '#D10000', fontFamily: 'var(--font-display)', fontWeight: 900 }}>.GG</span>
        </motion.div>

        <motion.div
          {...fadeUp(0.2)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            background: '#080808',
            border: '1px solid rgba(255,255,255,0.08)',
            padding: '28px 32px',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0, left: 0, right: 0,
              height: '1px',
              background: 'linear-gradient(to right, #D10000, transparent)',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '15px',
              color: 'rgba(255,255,255,0.7)',
              letterSpacing: '0.04em',
              flex: 1,
              wordBreak: 'break-all',
            }}
          >
            {SCRIPT}
          </span>
          <button
            onClick={handleCopy}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: copied ? '#00cc66' : '#ffffff',
              background: copied ? 'rgba(0,204,102,0.1)' : '#D10000',
              border: 'none',
              padding: '13px 26px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {copied ? 'COPIED' : 'COPY'}
          </button>
        </motion.div>
      </motion.div>

      {/* Image + Features section */}
      <motion.div
        {...fadeUp(0.3)}
        style={{ padding: '64px 48px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: '60px', alignItems: 'flex-start', flexWrap: 'wrap' }}
      >
        {/* Screenshot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
          style={{ flexShrink: 0 }}
        >
          <img
            src="https://media.db.com/images/public/6a3178424624036a9b8608b9/fd3317420_image.png"
            alt="TestSubject.GG UI"
            style={{
              display: 'block',
              width: '420px',
              maxWidth: '100%',
              border: '2px solid #ffffff',
              outline: '1px solid rgba(255,255,255,0.15)',
              boxShadow: '0 0 16px 4px rgba(255,255,255,0.35), 0 0 40px 8px rgba(255,255,255,0.12)',
            }}
          />
        </motion.div>

        {/* Features list */}
        <motion.div {...fadeUp(0.45)} style={{ flex: 1, minWidth: '200px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '18px', color: '#D10000', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '28px' }}>
            FEATURES
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '12px' }}>
            {['NoClip','Flight','Speed','InfJump','Esp','TP TO PLAYER','Follow Player','Invisibility','Sandevistan','Time Erasure','SPECTATE','AIMBOT'].map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.5 + i * 0.04 }}
                className="data-module"
                style={{ padding: '8px 12px', background: '#080808' }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '11px', letterSpacing: '0.12em', color: '#ffffff', textTransform: 'uppercase' }}>
                  {feat}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Feature grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1px',
          background: 'rgba(255,255,255,0.04)',
          borderTop: '1px solid rgba(255,255,255,0.04)'
        }}>
        
        {features.map((f, idx) =>
        <motion.div
          key={f.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.6 + idx * 0.07 }}
          className="data-module hidden"
          style={{
            background: '#000000',
            padding: '40px 36px',
            transition: 'background 0.2s ease'
          }}
          onMouseEnter={(e) => {e.currentTarget.style.background = '#080808';}}
          onMouseLeave={(e) => {e.currentTarget.style.background = '#000000';}}>
          
            <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '9px',
              color: '#D10000',
              letterSpacing: '0.25em',
              marginBottom: '16px'
            }}>
              {f.id}
            </div>

            <DecryptText
            text={f.title}
            style={{
              display: 'block',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '15px',
              letterSpacing: '0.15em',
              color: '#ffffff',
              textTransform: 'uppercase',
              marginBottom: '14px',
              cursor: 'default'
            }} />

            <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: 'rgba(255,255,255,0.35)',
              lineHeight: 1.7,
              letterSpacing: '0.03em',
              margin: 0
            }}>
              {f.description}
            </p>
          </motion.div>
        )}
      </div>

      <div style={{ padding: '0 48px 72px' }} />
    </div>
  );
}