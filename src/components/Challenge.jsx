import React from 'react';
import { EyeOff, UserX, Monitor, SearchX, Handshake, ShieldAlert } from 'lucide-react';

const Challenge = () => {
  return (
    <section id="challenge" className="bg-grid">
      <div className="container">
        <span className="eyebrow gsap-fade-up"><ShieldAlert size={14} /> The Baseline</span>
        <h2 className="section-title gsap-fade-up">Where SK Super<br/>TMT Started</h2>
        
        <div className="grid-3">
          <div className="neo-card neo-hover gsap-fade-up">
            <div className="icon-box"><EyeOff size={24} /></div>
            <h3>01. Minimal Offline Presence</h3>
            <p style={{ marginTop: '1rem' }}>No hoardings, signage, or physical brand visibility across dealer & distributor touchpoints in Karnataka.</p>
          </div>
          <div className="neo-card neo-hover gsap-fade-up">
            <div className="icon-box"><UserX size={24} /></div>
            <h3>02. No Brand Ambassador</h3>
            <p style={{ marginTop: '1rem' }}>No face representing the brand. Competitors had aggressive celebrity or regional ambassador strategies.</p>
          </div>
          <div className="neo-card neo-hover gsap-fade-up">
            <div className="icon-box"><Monitor size={24} /></div>
            <h3>03. Static Website</h3>
            <p style={{ marginTop: '1rem' }}>An outdated, non-interactive website offering no value to dealers, distributors, or end customers.</p>
          </div>
          <div className="neo-card neo-hover gsap-fade-up">
            <div className="icon-box"><SearchX size={24} /></div>
            <h3>04. Low Search Volume</h3>
            <p style={{ marginTop: '1rem' }}>Brand was invisible online. Searches from rural and semi-urban Karnataka returned no results for SK Super TMT.</p>
          </div>
          <div className="neo-card neo-hover gsap-fade-up">
            <div className="icon-box"><Handshake size={24} /></div>
            <h3>05. No Dealer Engagement</h3>
            <p style={{ marginTop: '1rem' }}>No formal reward, recognition, or relationship management system for dealers and distributors.</p>
          </div>
          <div className="neo-card neo-hover gsap-fade-up">
            <div className="icon-box"><ShieldAlert size={24} /></div>
            <h3>06. Competitor Dominance</h3>
            <p style={{ marginTop: '1rem' }}>Established steel brands occupied shelf space, mindshare, and local brand loyalty in target markets.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Challenge;
