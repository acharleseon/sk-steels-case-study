import React from 'react';
import { FileText, ArrowDown } from 'lucide-react';
import DotField from './DotField';

const Hero = () => {
  return (
    <header style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--brand-yellow)', borderBottom: '1px solid var(--pitch-black)' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <DotField
          dotRadius={1.5}
          dotSpacing={24}
          bulgeStrength={67}
          glowRadius={160}
          sparkle={true}
          waveAmplitude={0}
          gradientFrom="#111"
          gradientTo="#111"
          glowColor="rgba(255, 255, 255, 0.2)"
        />
      </div>
      <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 'clamp(2rem, 5vw, 4rem)', paddingBottom: 'clamp(2rem, 5vw, 4rem)' }}>
        <div className="gsap-fade-up" style={{ padding: 'clamp(4rem, 12vw, 10rem) clamp(1rem, 5vw, 2rem)', textAlign: 'center', maxWidth: '1200px', margin: '0 auto' }}>
          <span className="eyebrow white" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}><FileText size={16} /> Case Study 2024 - Present</span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 10vw, 8rem)', fontWeight: 900, marginBottom: '1.5rem', lineHeight: 1, textTransform: 'uppercase', color: 'var(--pitch-black)' }}>SK SUPER TMT</h1>
          <p style={{ fontSize: 'clamp(1.25rem, 3vw, 2rem)', fontWeight: 600, marginBottom: '4rem', maxWidth: '900px', marginLeft: 'auto', marginRight: 'auto', color: 'var(--pitch-black)' }}>
            Karnataka's Steel Brand Transformation Journey.<br/>Full-Stack Brand & Growth Partnership.
          </p>
          <a href="#challenge" className="btn neo-hover" style={{ fontSize: '1.25rem', padding: '1.25rem 3rem' }}>View the Blueprint <ArrowDown size={20} /></a>
        </div>
      </div>
    </header>
  );
};

export default Hero;
