'use client'

export default function GlobalBackground() {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      pointerEvents: 'none',
      zIndex: 9999,
      mixBlendMode: 'screen',
      overflow: 'hidden',
    }}>
      {/* Orb 1: Warm Cream */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '20%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(252,243,226,0.3) 0%, transparent 70%)',
        filter: 'blur(40px)',
        animation: 'bg-drift 20s infinite ease-in-out, bg-pulse 15s infinite ease-in-out',
      }} />
      
      {/* Orb 2: Soft Burgundy */}
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '10%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(108,45,46,0.15) 0%, transparent 70%)',
        filter: 'blur(60px)',
        animation: 'bg-drift 25s infinite ease-in-out reverse, bg-pulse 18s infinite ease-in-out 2s',
      }} />
      
      {/* Orb 3: Accent */}
      <div style={{
        position: 'absolute',
        top: '60%',
        left: '50%',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(252,180,80,0.1) 0%, transparent 70%)',
        filter: 'blur(50px)',
        animation: 'bg-drift 15s infinite ease-in-out, bg-pulse 12s infinite ease-in-out 1s',
      }} />

      {/* 15 Floating Stethoscopes */}
      {[
        { top: '10%', left: '15%', delay: '0s', dur: '2s', scale: 1 },
        { top: '25%', left: '85%', delay: '1s', dur: '1.6s', scale: 0.8 },
        { top: '50%', left: '10%', delay: '2s', dur: '2.3s', scale: 1.2 },
        { top: '70%', left: '80%', delay: '0.5s', dur: '1.8s', scale: 0.9 },
        { top: '85%', left: '30%', delay: '1.5s', dur: '2.1s', scale: 1.1 },
        { top: '15%', left: '60%', delay: '3s', dur: '1.5s', scale: 0.7 },
        { top: '40%', left: '40%', delay: '0.2s', dur: '2.3s', scale: 1.3 },
        { top: '65%', left: '65%', delay: '2.5s', dur: '1.6s', scale: 0.85 },
        { top: '80%', left: '15%', delay: '1.2s', dur: '2s', scale: 1.05 },
        { top: '30%', left: '70%', delay: '0.8s', dur: '1.7s', scale: 0.95 },
        { top: '55%', left: '25%', delay: '1.8s', dur: '2.2s', scale: 1.15 },
        { top: '20%', left: '35%', delay: '2.2s', dur: '1.6s', scale: 0.75 },
        { top: '90%', left: '55%', delay: '0.4s', dur: '2.4s', scale: 1.25 },
        { top: '45%', left: '85%', delay: '1.1s', dur: '1.9s', scale: 0.88 },
        { top: '75%', left: '45%', delay: '2.8s', dur: '2s', scale: 1.08 },
      ].map((steth, i) => (
        <div key={i} style={{
          position: 'absolute',
          top: steth.top,
          left: steth.left,
          opacity: 0.12,
          transform: `scale(${steth.scale})`,
          animation: `stethoscope-bounce ${steth.dur} infinite ease-in-out ${steth.delay}, bg-drift ${parseFloat(steth.dur) * 3}s infinite ease-in-out ${i % 2 === 0 ? 'reverse' : ''}`,
          color: i % 2 === 0 ? 'var(--cream)' : 'var(--burgundy)',
        }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 14.5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h1a3 3 0 0 1 3 3v6.5a3 3 0 0 1-3 3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M4 14.5v1A6.5 6.5 0 0 0 10.5 22h1a6.5 6.5 0 0 0 6.5-6.5v-1" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="18" cy="11" r="3"/>
          </svg>
        </div>
      ))}
    </div>
  )
}
