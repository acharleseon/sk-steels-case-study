import React, { useState } from 'react';
import { MapPin, Star, Laptop, Search, Target, Check, ArrowRight, X } from 'lucide-react';
import InteractiveFlowChart from './InteractiveFlowChart';

const Pillars = () => {
  const [lightboxImage, setLightboxImage] = useState(null);

  return (
    <>
      {/* Pillar 1 */}
      <section id="pillar-1" className="bg-black">
        <div className="container">
          <span className="eyebrow black gsap-fade-up"><MapPin size={14} /> Pillar 01</span>
          <h2 className="section-title gsap-fade-up" style={{ textAlign: 'left', marginBottom: '3rem' }}>Offline Brand Presence</h2>
          
          <div className="grid-2 gsap-fade-up" style={{ alignItems: 'start', marginBottom: '4rem' }}>
            <div>
              <p style={{ fontSize: '1.125rem', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                At the initial stage, SK Super TMT had minimal offline visibility and lacked a strong dealer-level physical presence in the market. Most dealers and distributors were handling multiple TMT brands simultaneously, where competing brands gained greater importance through stronger visibility materials such as arch branding, danglers, hoardings, dealer engagement programs, commission structures, and emotionally connected gifting strategies.
              </p>
              <p style={{ fontSize: '1.125rem', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                Due to limited branding strength, less impactful design systems, and lack of strong market recall, SK Super TMT received comparatively lower dealer attention and priority positioning inside shops and distribution points. To address this challenge, <strong>EON8 executed a complete offline brand presence transformation strategy.</strong>
              </p>
            </div>
            <div>
              <p style={{ fontSize: '1.125rem', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                EON8 developed a strong offline visibility ecosystem that included hoardings, arch branding, danglers, signage boards, bus back advertisements, Stall, dealer shop branding materials, branded stationery such as notepads, premium pens, and spiritually and utility based articles. The focus was not only on visibility, but also on creating "indispensable branding materials" that dealers would continuously use and prominently display inside their shops and offices.
              </p>
              <p style={{ fontSize: '1.125rem', marginBottom: '0', lineHeight: '1.8' }}>
                The overall branding approach focused on linguistically relatable communication, culturally connected storytelling, youth-oriented branding, and regionally rooted creative concepts that connected naturally with local audiences.
              </p>
            </div>
          </div>
            
          <div className="gsap-fade-up">
             <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--brand-yellow)', textTransform: 'uppercase' }}>Our Works</h3>
             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
                <div className="neo-img-wrapper neo-hover" style={{ aspectRatio: '1/1', padding: 0, cursor: 'pointer' }} onClick={() => setLightboxImage('/assets/slide5_img2.png')}><img src="/assets/slide5_img2.png" alt="Our Works" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                <div className="neo-img-wrapper neo-hover" style={{ aspectRatio: '1/1', padding: 0, cursor: 'pointer' }} onClick={() => setLightboxImage('/assets/slide5_img3.png')}><img src="/assets/slide5_img3.png" alt="Our Works" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                <div className="neo-img-wrapper neo-hover" style={{ aspectRatio: '1/1', padding: 0, cursor: 'pointer' }} onClick={() => setLightboxImage('/assets/slide5_img4.png')}><img src="/assets/slide5_img4.png" alt="Our Works" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                <div className="neo-img-wrapper neo-hover" style={{ aspectRatio: '1/1', padding: 0, cursor: 'pointer' }} onClick={() => setLightboxImage('/assets/slide5_img5.png')}><img src="/assets/slide5_img5.png" alt="Our Works" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                <div className="neo-img-wrapper neo-hover" style={{ aspectRatio: '1/1', padding: 0, cursor: 'pointer' }} onClick={() => setLightboxImage('/assets/slide5_img6.png')}><img src="/assets/slide5_img6.png" alt="Our Works" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                <div className="neo-img-wrapper neo-hover" style={{ aspectRatio: '1/1', padding: 0, cursor: 'pointer' }} onClick={() => setLightboxImage('/assets/slide5_img7.png')}><img src="/assets/slide5_img7.png" alt="Our Works" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
             </div>
          </div>
        </div>
      </section>

      {/* Strengthening Emotional Connection Section */}
      <section style={{ backgroundColor: 'var(--pure-white)', borderBottom: 'var(--border-width) solid var(--pitch-black)' }}>
        <div className="container" style={{ padding: '6rem 2rem' }}>
          <div className="grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            
            {/* Image Side */}
            <div className="gsap-fade-up" style={{ position: 'relative' }}>
              <div className="neo-card neo-hover" style={{ padding: '1.5rem', background: 'var(--brand-yellow)', transform: 'rotate(-2deg)', cursor: 'pointer' }}>
                <div style={{ background: 'var(--pure-white)', border: '2px solid var(--pitch-black)', overflow: 'hidden' }}>
                  {/* Using mixBlendMode multiply in case the image has a slightly off-white background */}
                  <img src="/assets/slide4_img1.png" alt="Golden Idol Gifting" style={{ width: '100%', display: 'block', mixBlendMode: 'multiply' }} />
                </div>
              </div>
              {/* Floating decorative element */}
              <div className="eyebrow black neo-hover" style={{ position: 'absolute', bottom: '-15px', right: '-15px', zIndex: 2, transform: 'rotate(4deg)' }}>
                <Star size={14} /> High Retention Gift
              </div>
            </div>
            
            {/* Content Side */}
            <div className="gsap-fade-up">
              <h4 style={{ color: 'var(--pitch-black)', marginBottom: '1.5rem', fontSize: 'clamp(1.75rem, 6vw, 2.5rem)', textTransform: 'uppercase', fontWeight: 900, fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1 }}>
                STRENGTHENING EMOTIONAL CONNECTION
              </h4>
              <p style={{ fontSize: '1.125rem', marginBottom: '2rem', lineHeight: '1.6' }}>
                To strengthen emotional connection, EON8 introduced culturally and spiritually connected gifting concepts that dealers and distributors would genuinely value and retain in their shops and offices.
              </p>
              
              {/* Interactive List Cards */}
              <div className="grid-2" style={{ gap: '1rem', marginBottom: '3rem' }}>
                <div className="neo-card neo-hover" style={{ padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1rem', cursor: 'pointer' }}>
                   <div style={{ background: 'var(--brand-yellow)', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--pitch-black)', borderRadius: '50%', flexShrink: 0, fontWeight: 900 }}>1</div>
                   <span style={{ fontWeight: 700, fontSize: '1.05rem' }}>Lakshmi & Kubera-themed gifts</span>
                </div>
                <div className="neo-card neo-hover" style={{ padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1rem', cursor: 'pointer' }}>
                   <div style={{ background: 'var(--brand-yellow)', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--pitch-black)', borderRadius: '50%', flexShrink: 0, fontWeight: 900 }}>2</div>
                   <span style={{ fontWeight: 700, fontSize: '1.05rem' }}>Prosperity & money-attracting symbolic items</span>
                </div>
                <div className="neo-card neo-hover" style={{ padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1rem', cursor: 'pointer' }}>
                   <div style={{ background: 'var(--brand-yellow)', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--pitch-black)', borderRadius: '50%', flexShrink: 0, fontWeight: 900 }}>3</div>
                   <span style={{ fontWeight: 700, fontSize: '1.05rem' }}>Tirupathi Thayar large monthly calendars</span>
                </div>
                <div className="neo-card neo-hover" style={{ padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1rem', cursor: 'pointer' }}>
                   <div style={{ background: 'var(--brand-yellow)', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--pitch-black)', borderRadius: '50%', flexShrink: 0, fontWeight: 900 }}>4</div>
                   <span style={{ fontWeight: 700, fontSize: '1.05rem' }}>Spiritually connected premium desk accessories</span>
                </div>
              </div>

              {/* Dealer Platform Bridge */}
              <div className="neo-card black neo-hover" style={{ padding: '2.5rem', cursor: 'pointer' }}>
                <p style={{ fontWeight: 700, color: 'var(--pure-white)', fontSize: '1.125rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  Additionally, the website was strategically developed into a dealer and distributor relationship platform with dashboards, sales-based credit tracking, metrics, and reward systems.
                </p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', background: 'var(--brand-yellow)', color: 'var(--pitch-black)', padding: '0.75rem 1.5rem', fontWeight: 900, border: '2px solid var(--pitch-black)', boxShadow: '4px 4px 0px var(--pure-white)' }}>
                  <Check size={20} /> USED BY 70% OF DEALERS
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 2 */}
      <section id="pillar-2" className="bg-white" style={{ borderBottom: '1px solid var(--pitch-black)' }}>
        <div className="container">
          <span className="eyebrow gsap-fade-up"><Star size={14} /> Pillar 02</span>
          
          <div className="gsap-fade-up" style={{ textAlign: 'left', marginBottom: '3rem' }}>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>Brand Ambassador</h2>
            <h3 style={{ fontSize: 'clamp(1.25rem, 4vw, 1.5rem)', fontWeight: 700 }}>Giving SK Super TMT a Face the Market Recognizes</h3>
          </div>

          <div style={{ textAlign: 'center', width: '100%', margin: '0 auto' }}>
            <div className="neo-img-wrapper gsap-fade-up" style={{ aspectRatio: '16/9', borderRadius: '0', background: 'var(--pitch-black)', display: 'flex', marginBottom: '4rem', width: '100%' }}>
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/yDxgv-YSHro?autoplay=0&rel=0" 
                title="SK Super TMT Ad" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                style={{ display: 'block', border: 'none' }}
              ></iframe>
            </div>

            <div className="gsap-fade-up" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <p style={{ fontSize: '1.125rem', marginBottom: '1.5rem', width: '100%' }}>
                SK Super TMT had no brand ambassador — a major gap versus competitors. EON8 identified, recommended & connected the brand with <strong>Mr. Upendra</strong> — a regional figure with strong cultural resonance across Karnataka.
              </p>
              <p style={{ fontSize: '1.125rem', marginBottom: '3rem', width: '100%' }}>
                EON8 supported the full Ad shoot in Chennai — concept, coordination, and execution. The association instantly elevated brand perception in the competitive steel market.
              </p>
              
              <div className="neo-card neo-hover" style={{ background: 'var(--off-white)', padding: '2.5rem 1.5rem', width: '100%', textAlign: 'center' }}>
                <h4 style={{ marginBottom: '1rem' }}>THE EON8 ROLE:</h4>
                <p style={{ fontWeight: 900, fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(1rem, 3vw, 1.25rem)', marginBottom: '2rem', letterSpacing: '1px' }}>
                  IDENTIFY &rarr; RECOMMEND &rarr; CONNECT &rarr; EXECUTE
                </p>
                
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <span className="eyebrow white neo-hover"><Check size={12} /> Strong Brand Recall</span>
                  <span className="eyebrow white neo-hover"><Check size={12} /> Regional Trust Factor</span>
                  <span className="eyebrow white neo-hover"><Check size={12} /> Executed Ad Shoot</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 3 */}
      <section id="pillar-3" className="bg-grid">
        <div className="container text-center">
          <span className="eyebrow gsap-fade-up"><Laptop size={14} /> Pillar 03</span>
          <h2 className="section-title gsap-fade-up">Dealer & Distributor Platform</h2>
          <h3 className="gsap-fade-up" style={{ fontSize: '1.5rem', marginBottom: '4rem' }}>Static &rarr; Relationship Engine</h3>
          
          <div className="grid-2" style={{ textAlign: 'left' }}>
            <div className="neo-card neo-hover gsap-fade-up" style={{ background: 'var(--pure-white)' }}>
              <h3 style={{ marginBottom: '2rem', color: '#555', textDecoration: 'line-through' }}>BEFORE — Static Website</h3>
              <ul className="styled-list">
                <li><X size={18} style={{ color: '#000' }} /> No interactivity or engagement</li>
                <li><X size={18} style={{ color: '#000' }} /> No dealer or distributor data</li>
                <li><X size={18} style={{ color: '#000' }} /> No rewards or recognition system</li>
                <li><X size={18} style={{ color: '#000' }} /> No relationship management</li>
                <li><X size={18} style={{ color: '#000' }} /> No sales tracking or motivation</li>
              </ul>
            </div>
            
            <div className="neo-card yellow neo-hover gsap-fade-up">
              <h3 style={{ marginBottom: '2rem' }}>AFTER — Relationship Platform</h3>
              <ul className="styled-list">
                <li><Check size={18} /> Unique Login ID for each dealer</li>
                <li><Check size={18} /> Full profile: name, volume, territory</li>
                <li><Check size={18} /> Sales-driven credit points system</li>
                <li><Check size={18} /> Privilege Partner Passport — merit tiers</li>
                <li><Check size={18} /> WhatsApp reminders for point balance</li>
                <li><Check size={18} /> Gift redemption: cash, trips, vouchers</li>
              </ul>
            </div>
          </div>
          
          <div className="gsap-fade-up" style={{ marginTop: '3rem', background: 'var(--pitch-black)', color: 'var(--brand-yellow)', padding: '1.5rem', border: '1px solid var(--pitch-black)', display: 'inline-block', boxShadow: 'var(--hard-shadow)' }}>
            <p style={{ fontSize: '1.25rem', fontWeight: 700, textTransform: 'uppercase' }}>The platform motivates dealers to sell more — because points accumulate, rewards are real, and competition creates urgency.</p>
          </div>
        </div>
      </section>

      {/* Pillar 4 */}
      <section id="pillar-4" className="bg-white" style={{ borderTop: '1px solid var(--pitch-black)', borderBottom: '1px solid var(--pitch-black)' }}>
        <div className="container">
          <span className="eyebrow gsap-fade-up"><Search size={14} /> Pillar 04</span>
          
          <div className="gsap-fade-up" style={{ marginBottom: '3rem' }}>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>SEO & Online Visibility</h2>
            <h3 style={{ fontSize: 'clamp(1.25rem, 4vw, 1.5rem)' }}>Covering Every Corner of Karnataka</h3>
          </div>

          <div className="neo-card yellow gsap-fade-up" style={{ padding: '3rem', marginBottom: '4rem' }}>
             <div className="grid-2" style={{ alignItems: 'center', gap: '3rem' }}>
                <div>
                   <h3 style={{ fontSize: 'clamp(1.75rem, 6vw, 2.5rem)', marginBottom: '1rem', fontWeight: 900 }}>GOAL</h3>
                   <p style={{ fontSize: 'clamp(1.125rem, 4vw, 1.5rem)', fontWeight: 700, lineHeight: '1.4' }}>Any keyword searched from any location in Karnataka &rarr; SK Super TMT appears.</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <img src="/assets/Karnataka.png" alt="Karnataka Map" style={{ width: '100%', maxWidth: '400px', objectFit: 'contain' }} />
                </div>
             </div>
          </div>

          <div className="grid-2 gsap-fade-up">
            <div className="neo-card neo-hover" style={{ padding: '2rem' }}>
              <h4 style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '2px solid var(--pitch-black)', paddingBottom: '0.5rem' }}>01. LOCAL + REGIONAL SEO</h4>
              <p style={{ fontSize: '1.1rem' }}>Mapped all locations across South, North, and deep rural Karnataka. Any search from any area returns SK Super TMT.</p>
            </div>
            <div className="neo-card neo-hover" style={{ padding: '2rem' }}>
              <h4 style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '2px solid var(--pitch-black)', paddingBottom: '0.5rem' }}>02. SECONDARY KEYWORD STRATEGY</h4>
              <p style={{ fontSize: '1.1rem' }}>Mapped every city to surrounding areas — capturing rural & urban micro-searches competitors ignore.</p>
            </div>
            <div className="neo-card neo-hover" style={{ padding: '2rem' }}>
              <h4 style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '2px solid var(--pitch-black)', paddingBottom: '0.5rem' }}>03. GOOGLE MAPS MAPPING</h4>
              <p style={{ fontSize: '1.1rem' }}>All dealer locations mapped on Google. Every search for "steel nearby" returns SK Super TMT dealers organically.</p>
            </div>
            <div className="neo-card neo-hover" style={{ padding: '2rem' }}>
              <h4 style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '2px solid var(--pitch-black)', paddingBottom: '0.5rem' }}>04. DIRECT SEARCH VISIBILITY</h4>
              <p style={{ fontSize: '1.1rem' }}>Hoarding & signage campaigns increased brand searches online. Offline visibility created online search demand — a compounding effect across both channels.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 5 */}
      <section id="pillar-5" className="bg-black">
        <div className="container">
          <span className="eyebrow black gsap-fade-up"><Target size={14} /> Pillar 05</span>
          <h2 className="section-title gsap-fade-up">Lead Gen & Sales</h2>
          
          <div className="gsap-fade-up" style={{ marginBottom: '3rem', fontSize: '1.125rem', lineHeight: '1.6', color: 'var(--pure-white)' }}>
             <p style={{ marginBottom: '1rem', fontSize: '1.25rem' }}><strong>Strategically targeted Individual Buyers, Building Contractors, B2B clients, and G2B opportunities</strong> through focused performance marketing and lead-generation campaigns.</p>
             <ul style={{ listStyleType: 'square', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
                <li style={{ marginBottom: '0.5rem' }}>Executed builder and contractor-focused campaigns to improve brand trust, visibility, and direct inquiry generation.</li>
                <li style={{ marginBottom: '0.5rem' }}>Generated high-value B2B conversions and bulk TMT sales in tons through targeted industrial and business-focused campaigns.</li>
                <li style={{ marginBottom: '0.5rem' }}>Successfully secured major G2B opportunity through credibility-driven branding, strong positioning, and performance marketing strategies.</li>
                <li>Increased qualified dealer inquiries, distributor expansion, and high-potential business leads through continuous lead monitoring and campaign optimization.</li>
             </ul>
          </div>

          <div className="grid-2">
            <div className="neo-card neo-hover gsap-fade-up" style={{ color: 'var(--pitch-black)' }}>
              <h3 style={{ color: 'var(--pitch-black)', fontSize: '2rem', marginBottom: '1.5rem', borderBottom: '2px solid #000', paddingBottom: '1rem' }}>B2B Strategy</h3>
              <ul className="styled-list" style={{ color: 'var(--pitch-black)' }}>
                <li><ArrowRight size={14} style={{ top: '6px' }} /> Target: Dealers & Distributors</li>
                <li><ArrowRight size={14} style={{ top: '6px' }} /> Value: Long-term recurring revenue</li>
                <li><ArrowRight size={14} style={{ top: '6px' }} /> Qualification: Sales-volume based</li>
                <li><ArrowRight size={14} style={{ top: '6px' }} /> Focus: Qualified & potential leads only</li>
              </ul>
            </div>
            <div className="neo-card yellow neo-hover gsap-fade-up" style={{ color: 'var(--pitch-black)' }}>
              <h3 style={{ color: 'var(--pitch-black)', fontSize: '2rem', marginBottom: '1.5rem', borderBottom: '2px solid #000', paddingBottom: '1rem' }}>G2B Strategy</h3>
              <ul className="styled-list" style={{ color: 'var(--pitch-black)' }}>
                <li><ArrowRight size={14} style={{ top: '6px' }} /> Target: Government & Builders</li>
                <li><ArrowRight size={14} style={{ top: '6px' }} /> Value: High-value single-order volumes</li>
                <li><ArrowRight size={14} style={{ top: '6px' }} /> Focus: Infrastructure & construction</li>
                <li><ArrowRight size={14} style={{ top: '6px' }} /> Cycle: Long sales cycle, high reward</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 5 - Part 2: Campaigns Data */}
      <section className="bg-grid" style={{ borderTop: '1px solid var(--pitch-black)', borderBottom: '1px solid var(--pitch-black)', padding: '6rem 0' }}>
        <div className="container">
          <div className="gsap-fade-up">
            <h3 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', marginBottom: '2rem', color: 'var(--pitch-black)', fontWeight: 900 }}>Performance Marketing Campaigns</h3>
            <div style={{ overflowX: 'auto', boxShadow: 'var(--hard-shadow)', border: '1px solid var(--pitch-black)', background: 'var(--pure-white)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--pitch-black)' }}>
                <thead>
                  <tr>
                    <th style={{ padding: '1.5rem', textAlign: 'left', borderBottom: '1px solid var(--pitch-black)', borderRight: '1px solid var(--pitch-black)', backgroundColor: 'var(--brand-yellow)', fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.1rem', fontWeight: 900 }}>Performance Campaigns</th>
                    <th style={{ padding: '1.5rem', textAlign: 'left', borderBottom: '1px solid var(--pitch-black)', backgroundColor: 'var(--brand-yellow)', fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.1rem', fontWeight: 900 }}>Objective & Focus</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '1.5rem', borderBottom: '1px solid var(--pitch-black)', borderRight: '1px solid var(--pitch-black)' }}><strong>Plant Visit Ads</strong></td>
                    <td style={{ padding: '1.5rem', borderBottom: '1px solid var(--pitch-black)' }}>Show the scale & credibility of SK Super TMT's manufacturing facility</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '1.5rem', borderBottom: '1px solid var(--pitch-black)', borderRight: '1px solid var(--pitch-black)' }}><strong>Revenue Benefit Ads</strong></td>
                    <td style={{ padding: '1.5rem', borderBottom: '1px solid var(--pitch-black)' }}>Communicate distributor profitability and margin advantage</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '1.5rem', borderBottom: '1px solid var(--pitch-black)', borderRight: '1px solid var(--pitch-black)' }}><strong>Dealer Network Ads</strong></td>
                    <td style={{ padding: '1.5rem', borderBottom: '1px solid var(--pitch-black)' }}>Periodic campaigns that attract new dealer & distributor inquiries</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '1.5rem', borderRight: '1px solid var(--pitch-black)' }}><strong>Lead Qualification</strong></td>
                    <td style={{ padding: '1.5rem' }}>Scrutinize every lead, nurture only potential & qualified prospects</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="neo-card yellow neo-hover" style={{ marginTop: '2rem', padding: '1.5rem', textAlign: 'center', fontSize: 'clamp(1rem, 3vw, 1.25rem)', fontWeight: 900, textTransform: 'uppercase', color: 'var(--pitch-black)' }}>
               Before EON8: Low dealer base <span style={{ margin: '0 1rem' }}>|</span> After EON8: Expanded network + qualified pipeline
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 5 - Part 3: Ad Creatives */}
      <section className="bg-yellow" style={{ borderBottom: '1px solid var(--pitch-black)', padding: '6rem 0' }}>
        <div className="container text-center">
          <h3 className="gsap-fade-up" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', marginBottom: '3rem', color: 'var(--pitch-black)', fontWeight: 900, textTransform: 'uppercase' }}>Best Performed Campaigns</h3>
          <div className="grid-4 gsap-fade-up">
            <div className="neo-img-wrapper"><img src="/assets/slide11_img10.png" alt="Campaign 1" /></div>
            <div className="neo-img-wrapper"><img src="/assets/slide11_img11.png" alt="Campaign 2" /></div>
            <div className="neo-img-wrapper"><img src="/assets/slide11_img12.png" alt="Campaign 3" /></div>
            <div className="neo-img-wrapper"><img src="/assets/slide11_img13.png" alt="Campaign 4" /></div>
          </div>
        </div>
      </section>

      {/* Strategies Implemented & Results Achieved */}
      <section className="bg-white" style={{ borderTop: '1px solid var(--pitch-black)', borderBottom: '1px solid var(--pitch-black)' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            
            {/* Slide 12: Strategies Implemented */}
            <div className="gsap-fade-up">
              <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Strategies Implemented</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="neo-card neo-hover" style={{ padding: '1.5rem' }}>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>End-to-End Brand Management</h4>
                  <p>Managed complete brand presence across both online and offline platforms.</p>
                </div>
                <div className="neo-card neo-hover" style={{ padding: '1.5rem' }}>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Performance Marketing</h4>
                  <p>Executed targeted campaigns through Google My Business, Meta Ads, and selective Google Ads.</p>
                </div>
                <div className="neo-card neo-hover" style={{ padding: '1.5rem' }}>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>SEO Strategy</h4>
                  <p>Implemented SEO to strengthen organic visibility, search rankings, and inbound enquiries.</p>
                </div>
                <div className="neo-card neo-hover" style={{ padding: '1.5rem' }}>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Audience Targeting</h4>
                  <p>Focused campaigns on individual home builders, commercial builders, architects, and engineers.</p>
                </div>
              </div>
            </div>

            {/* Slide 13: Results Achieved */}
            <div className="gsap-fade-up">
              <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Results Achieved</h2>
              <div className="grid-2" style={{ gap: '1rem' }}>
                <div className="neo-card yellow neo-hover" style={{ padding: '2rem 1.5rem', textAlign: 'center', color: 'var(--pitch-black)' }}>
                  <h4 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '0.5rem', lineHeight: 1 }}>720</h4>
                  <p style={{ fontWeight: 700, textTransform: 'uppercase' }}>Qualified Leads Generated</p>
                </div>
                <div className="neo-card yellow neo-hover" style={{ padding: '2rem 1.5rem', textAlign: 'center', color: 'var(--pitch-black)' }}>
                  <h4 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '0.5rem', lineHeight: 1 }}>43</h4>
                  <p style={{ fontWeight: 700, textTransform: 'uppercase' }}>Franchise & Dealer Conversions</p>
                </div>
                <div className="neo-card yellow neo-hover" style={{ padding: '2rem 1.5rem', textAlign: 'center', color: 'var(--pitch-black)' }}>
                  <h4 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '0.5rem', lineHeight: 1 }}>723</h4>
                  <p style={{ fontWeight: 700, textTransform: 'uppercase' }}>MT of Steel Sales Contributed</p>
                </div>
                <div className="neo-card yellow neo-hover" style={{ padding: '2rem 1.5rem', textAlign: 'center', color: 'var(--pitch-black)' }}>
                  <h4 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '0.5rem', lineHeight: 1.2 }}>₹60k-80k</h4>
                  <p style={{ fontWeight: 700, textTransform: 'uppercase' }}>Avg. Monthly Marketing Spend</p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>
      {/* Slide 14: Full-Stack Partner */}
      <section className="bg-black" style={{ padding: '6rem 0' }}>
        <div className="container">
          <div className="text-center gsap-fade-up" style={{ marginBottom: '4rem' }}>
            <h2 className="section-title" style={{ color: 'var(--brand-yellow)', marginBottom: '1rem' }}>EON8 — THE FULL-STACK PARTNER</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--pure-white)' }}>Everything handled by EON8. Only printing goes outside.</p>
          </div>

          <div className="grid-4 gsap-fade-up">
            {/* Strategy */}
            <div className="neo-card neo-hover" style={{ padding: '1.5rem', color: 'var(--pitch-black)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '2px solid var(--pitch-black)', paddingBottom: '0.5rem', fontWeight: 900, color: 'var(--pitch-black)' }}>STRATEGY</h3>
              <ul className="styled-list" style={{ color: 'var(--pitch-black)' }}>
                <li><Check size={14} style={{ top: '6px' }} /> Brand audit & competitive mapping</li>
                <li><Check size={14} style={{ top: '6px' }} /> Channel strategy (offline + online)</li>
                <li><Check size={14} style={{ top: '6px' }} /> Dealer & distributor growth plan</li>
                <li><Check size={14} style={{ top: '6px' }} /> Content & campaign calendar</li>
              </ul>
            </div>

            {/* Execution */}
            <div className="neo-card neo-hover" style={{ padding: '1.5rem', color: 'var(--pitch-black)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '2px solid var(--pitch-black)', paddingBottom: '0.5rem', fontWeight: 900, color: 'var(--pitch-black)' }}>EXECUTION</h3>
              <ul className="styled-list" style={{ color: 'var(--pitch-black)' }}>
                <li><Check size={14} style={{ top: '6px' }} /> Hoardings, signage & gifting</li>
                <li><Check size={14} style={{ top: '6px' }} /> Ad film production (Upendra)</li>
                <li><Check size={14} style={{ top: '6px' }} /> Performance marketing campaigns</li>
                <li><Check size={14} style={{ top: '6px' }} /> Google Maps dealer listing</li>
              </ul>
            </div>

            {/* Digital */}
            <div className="neo-card neo-hover" style={{ padding: '1.5rem', color: 'var(--pitch-black)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '2px solid var(--pitch-black)', paddingBottom: '0.5rem', fontWeight: 900, color: 'var(--pitch-black)' }}>DIGITAL</h3>
              <ul className="styled-list" style={{ color: 'var(--pitch-black)' }}>
                <li><Check size={14} style={{ top: '6px' }} /> Full SEO — local & regional</li>
                <li><Check size={14} style={{ top: '6px' }} /> Website transformation & maintenance</li>
                <li><Check size={14} style={{ top: '6px' }} /> Dealer login platform build</li>
                <li><Check size={14} style={{ top: '6px' }} /> WhatsApp communication integration</li>
              </ul>
            </div>

            {/* Sales */}
            <div className="neo-card yellow neo-hover" style={{ padding: '1.5rem', color: 'var(--pitch-black)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '2px solid var(--pitch-black)', paddingBottom: '0.5rem', fontWeight: 900, color: 'var(--pitch-black)' }}>SALES</h3>
              <ul className="styled-list" style={{ color: 'var(--pitch-black)' }}>
                <li><Check size={14} style={{ top: '6px' }} /> Lead generation & qualification</li>
                <li><Check size={14} style={{ top: '6px' }} /> Dealer/distributor onboarding</li>
                <li><Check size={14} style={{ top: '6px' }} /> Credit points & reward system</li>
                <li><Check size={14} style={{ top: '6px' }} /> Reporting & performance monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <InteractiveFlowChart />

      {/* CTA Section */}
      <section className="bg-grid" style={{ padding: '6rem 0', borderTop: '1px solid var(--pitch-black)' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="gsap-fade-up" style={{ textAlign: 'center', marginBottom: '3rem' }}>
             <h2 style={{ fontSize: 'clamp(1.25rem, 5vw, 2rem)', marginBottom: '1rem', fontWeight: 900, textTransform: 'uppercase', color: 'var(--pitch-black)' }}>
                EON8 = Strategy + Execution + Website + Digital + Sales Enablement
             </h2>
             <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--pitch-black)' }}>
                END TO END
             </p>
          </div>
          <a href="https://www.eon8.com/" target="_blank" rel="noopener noreferrer" className="btn neo-hover gsap-fade-up" style={{ fontSize: '1.25rem', padding: '1.25rem 3rem' }}>
            Contact Us &rarr;
          </a>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            cursor: 'zoom-out'
          }}
          onClick={() => setLightboxImage(null)}
        >
          <img 
            src={lightboxImage} 
            alt="Full Screen Work" 
            style={{ 
              maxWidth: '100%', 
              maxHeight: '100%', 
              objectFit: 'contain',
              border: '4px solid var(--brand-yellow)'
            }} 
          />
          <button 
            style={{
              position: 'absolute',
              top: '2rem',
              right: '2rem',
              background: 'var(--brand-yellow)',
              border: '2px solid var(--pitch-black)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.5rem',
              boxShadow: '4px 4px 0px var(--pitch-black)'
            }}
            onClick={() => setLightboxImage(null)}
          >
            <X size={24} color="var(--pitch-black)" />
          </button>
        </div>
      )}
    </>
  );
};

export default Pillars;
