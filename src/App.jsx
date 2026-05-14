import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import Hero from './components/Hero';
import Challenge from './components/Challenge';
import Pillars from './components/Pillars';

function App() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // General fade-up animation for all elements with .gsap-fade-up class
      gsap.utils.toArray('.gsap-fade-up').forEach((elem) => {
        gsap.from(elem, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: elem,
            start: 'top 95%',
          }
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      <nav>
        <div className="brand-font">EON8 AGENCY</div>
        <a href="https://www.eon8.com/" target="_blank" rel="noopener noreferrer" className="btn yellow neo-hover">Contact Us &rarr;</a>
      </nav>
      
      <Hero />
      
      {/* Marquee Section */}
      <div className="marquee-wrapper">
        <div className="marquee-content">
          <div className="marquee-item">EON8 FULL-STACK BRAND TRANSFORMATION &#9733; SK SUPER TMT</div>
          <div className="marquee-item">EON8 FULL-STACK BRAND TRANSFORMATION &#9733; SK SUPER TMT</div>
          <div className="marquee-item">EON8 FULL-STACK BRAND TRANSFORMATION &#9733; SK SUPER TMT</div>
          <div className="marquee-item">EON8 FULL-STACK BRAND TRANSFORMATION &#9733; SK SUPER TMT</div>
        </div>
        <div className="marquee-content" aria-hidden="true">
          <div className="marquee-item">EON8 FULL-STACK BRAND TRANSFORMATION &#9733; SK SUPER TMT</div>
          <div className="marquee-item">EON8 FULL-STACK BRAND TRANSFORMATION &#9733; SK SUPER TMT</div>
          <div className="marquee-item">EON8 FULL-STACK BRAND TRANSFORMATION &#9733; SK SUPER TMT</div>
          <div className="marquee-item">EON8 FULL-STACK BRAND TRANSFORMATION &#9733; SK SUPER TMT</div>
        </div>
      </div>

      <Challenge />
      <Pillars />
    </div>
  );
}

export default App;
