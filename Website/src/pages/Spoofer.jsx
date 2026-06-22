const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import DecryptText from '../components/DecryptText';
import ScanLine from '../components/ScanLine';

const modules = [
{
  id: '01',
  tag: 'IDENTITY_CORE',
  title: 'HWID RESET',
  description: 'Comprehensive hardware identifier regeneration. Motherboard serial, drive signatures, MAC addresses — all cycled to factory-fresh values.',
  stat: '100%',
  statLabel: 'TRACE REMOVAL'
},
{
  id: '02',
  tag: 'NETWORK_LAYER',
  title: 'IP OBFUSCATION',
  description: 'Deep packet routing via residential exit nodes. Connection fingerprint is indistinguishable from genuine consumer traffic.',
  stat: '< 3ms',
  statLabel: 'OVERHEAD'
},
{
  id: '03',
  tag: 'REGISTRY_SWEEP',
  title: 'ARTIFACT PURGE',
  description: 'Automated registry key scrubbing and log file overwrite. Forensic-grade deletion with zero residual trace.',
  stat: '512+',
  statLabel: 'VECTORS CLEARED'
},
{
  id: '04',
  tag: 'TEMPORAL_LAYER',
  title: 'TIMESTAMP FORGE',
  description: 'System and file metadata timestamps normalized. Activity windows collapsed to eliminate pattern recognition.',
  stat: 'ZERO',
  statLabel: 'RESIDUE'
}];

export default function Spoofer() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#000000',
        paddingTop: '60px',
        paddingBottom: '60px',
        position: 'relative',
        overflow: 'hidden'
      }}>
      
      <ScanLine />

      {/* Title above download */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '64px 48px 0' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 0,
          }}
        >
          <span style={{ color: '#ffffff', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(36px, 6vw, 72px)', letterSpacing: '-0.02em' }}>TestSubject</span>
          <span style={{ color: '#D10000', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(36px, 6vw, 72px)', letterSpacing: '-0.02em' }}>.SPOOFER</span>
        </div>
      </div>

      {/* Download button */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '32px 48px 0' }}>
        <button
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '15px',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: '#ffffff',
            background: '#D10000',
            border: 'none',
            padding: '18px 72px',
            cursor: 'pointer',
            borderRadius: '999px',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
            boxShadow: '0 0 20px rgba(209,0,0,0.4)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.07)';
            e.currentTarget.style.boxShadow = '0 0 40px rgba(209,0,0,0.75)';
            e.currentTarget.style.background = '#ff1a1a';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 0 20px rgba(209,0,0,0.4)';
            e.currentTarget.style.background = '#D10000';
          }}
        >
          DOWNLOAD
        </button>
      </div>

      {/* UI Screenshot */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '48px 48px 0' }}>
        <img
          src="https://media.db.com/images/public/6a3178424624036a9b8608b9/cb12d36f6_image.png"
          alt="TestSubject.Spoofer UI"
          style={{
            display: 'block',
            width: '620px',
            maxWidth: '100%',
            border: '2px solid #ffffff',
            outline: '1px solid rgba(255,255,255,0.15)',
            boxShadow: '0 0 16px 4px rgba(255,255,255,0.35), 0 0 40px 8px rgba(255,255,255,0.12)',
          }}
        />
      </div>

      {/* Description */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '24px 48px 0' }}>
        <p
          style={{
            maxWidth: '620px',
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.7,
            letterSpacing: '0.03em',
            margin: 0,
            textAlign: 'center',
          }}
        >
          <span style={{ color: '#D10000', fontWeight: 600 }}>What does it do?</span>{' '}
          TestSubject.Spoofer automatically changes your MAC address by navigating to Device Manager → Network Adapters → Properties → Advanced tab → Network Address, then replacing your original MAC address with a randomly generated one.
        </p>

        <p
          style={{
            maxWidth: '620px',
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.7,
            letterSpacing: '0.03em',
            margin: 0,
            textAlign: 'center',
          }}
        >
          <span style={{ color: '#D10000', fontWeight: 600 }}>What does 'SHOW IN CMD' mean, and what's its purpose?</span>{' '}
          That button shows your current MAC address by running Win + R → cmd → ipconfig /all.
        </p>
      </div>

      {/* Header */}
      

      

      {/* Data modules */}
      <div style={{ padding: '0' }}>
        {modules.map((mod, i) => null

        )}
      </div>

      {/* Reset CTA */}
      

      
    </div>);

}