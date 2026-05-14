import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--brand-yellow)', padding: '6rem 2rem', textAlign: 'center', borderTop: '1px solid var(--pitch-black)' }}>
      <div className="container">
        <h2 className="section-title gsap-fade-up" style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>EON8 &mdash; THE FULL-STACK PARTNER</h2>
        <p className="gsap-fade-up" style={{ fontSize: '1.25rem', fontWeight: '500', marginBottom: '4rem' }}>Everything handled by EON8. Only printing goes outside.</p>
        
        <div className="grid-3" style={{ textAlign: 'left' }}>
          <div className="neo-card neo-hover gsap-fade-up">
            <h3>STRATEGY</h3>
            <ul className="styled-list" style={{ marginTop: '1.5rem' }}>
              <li>Brand audit & competitive mapping</li>
              <li>Channel strategy (offline + online)</li>
              <li>Dealer & distributor growth plan</li>
              <li>Content & campaign calendar</li>
            </ul>
          </div>
          
          <div className="neo-card neo-hover gsap-fade-up">
            <h3>EXECUTION & DIGITAL</h3>
            <ul className="styled-list" style={{ marginTop: '1.5rem' }}>
              <li>Hoardings, signage & gifting</li>
              <li>Ad film production (Upendra)</li>
              <li>Performance marketing campaigns</li>
              <li>Full SEO & Website transformation</li>
            </ul>
          </div>

          <div className="neo-card neo-hover gsap-fade-up">
            <h3>SALES ENABLEMENT</h3>
            <ul className="styled-list" style={{ marginTop: '1.5rem' }}>
              <li>Lead generation & qualification</li>
              <li>Dealer/distributor onboarding</li>
              <li>Credit points & reward system</li>
              <li>Reporting & performance monitoring</li>
            </ul>
          </div>
        </div>

        <div className="gsap-fade-up" style={{ marginTop: '5rem' }}>
          <p style={{ fontWeight: 900, fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', textTransform: 'uppercase' }}>
            EON8 = Strategy + Execution + Website + Digital + Sales Enablement
          </p>
          <p style={{ marginTop: '1rem', fontWeight: 700 }}>END TO END</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
