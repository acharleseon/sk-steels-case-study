import React, { useState } from 'react';

const flowChartData = {
  label: "DIGITAL MARKETING AND SEO STRATEGY",
  children: [
    {
      label: "SK SUPER TMT SEO REPORT",
      children: [
        {
          label: "GOOGLE ANALYTICS",
          children: [
            { label: "ACTIVE USERS: 758" },
            { label: "NEW USERS: 696" },
            { label: "ENGAGEMENT: 1M 18S" },
          ]
        },
        {
          label: "TRAFFIC CHANNELS",
          children: [
            { label: "ORGANIC SEARCH (58.58%)" },
            { label: "DIRECT (36.15%)" },
            { label: "SOCIAL & REFERRAL" },
          ]
        },
        {
          label: "DEVICE & OS",
          children: [
            { label: "MOBILE: 61.1%" },
            { label: "DESKTOP: 38.9%" },
            { label: "TOP OS: ANDROID" },
          ]
        },
        {
          label: "KEYWORDS & CONTENT",
          children: [
            { label: "TOP RANKING: PURE IRON ORE TMT" },
            { label: "REGIONAL: BANGALORE & MYSORE" },
            { label: "BLOG TOPICS: SEISMIC SAFETY, CERTIFICATIONS" },
          ]
        }
      ]
    },
    {
      label: "PERFORMANCE RESULTS",
      children: [
        { label: "720 QUALIFIED LEADS" },
        { label: "43 FRANCHISE CONVERSIONS" },
        { label: "723 MT STEEL SALES" },
        { label: "AVG SPEND: 60K - 80K/MO" }
      ]
    }
  ]
};

const TreeNode = ({ node, level = 0, isLast = false }) => {
  // Only the root node (level 0) is expanded by default
  const [isExpanded, setIsExpanded] = useState(level === 0);
  const hasChildren = node.children && node.children.length > 0;

  const handleToggle = () => {
    if (hasChildren) setIsExpanded(!isExpanded);
  };

  const isRoot = level === 0;

  return (
    <div style={{ position: 'relative', marginTop: isRoot ? '0' : '0.5rem' }}>
      {/* Horizontal connector line for children (except root) */}
      {!isRoot && (
        <div style={{ 
          position: 'absolute', 
          left: '-1.5rem', 
          top: '1.2rem', 
          width: '1.5rem', 
          height: '1px', 
          backgroundColor: 'var(--pitch-black)' 
        }} />
      )}

      {/* Main Node Box */}
      <div 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.75rem', 
          padding: 'clamp(0.5rem, 2vw, 0.75rem) clamp(0.75rem, 3vw, 1rem)', 
          cursor: hasChildren ? 'pointer' : 'default',
          backgroundColor: isRoot ? 'var(--pitch-black)' : 'var(--pure-white)',
          border: isRoot ? 'none' : '1px solid var(--pitch-black)',
          userSelect: 'none',
          transition: 'background-color 0.2s',
          color: isRoot ? 'var(--brand-yellow)' : 'var(--pitch-black)',
          fontFamily: 'monospace, sans-serif',
          fontWeight: isRoot ? 700 : 600,
          fontSize: isRoot ? 'clamp(1rem, 3vw, 1.125rem)' : 'clamp(0.85rem, 2.5vw, 1rem)',
          letterSpacing: '0.5px',
          width: '100%',
          maxWidth: '100%',
          boxShadow: isRoot ? 'none' : '2px 2px 0px rgba(0,0,0,0.1)'
        }}
        onClick={handleToggle}
        onMouseEnter={(e) => {
          if (!isRoot && hasChildren) e.currentTarget.style.backgroundColor = 'var(--bg-gray)';
        }}
        onMouseLeave={(e) => {
          if (!isRoot) e.currentTarget.style.backgroundColor = 'var(--pure-white)';
        }}
      >
        {/* +/- Box Icon */}
        <div style={{ 
          minWidth: '16px', 
          height: '16px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          border: isRoot ? '1px solid var(--brand-yellow)' : '1px solid var(--pitch-black)', 
          backgroundColor: 'var(--pure-white)', 
          color: 'var(--pitch-black)', 
          fontSize: '12px', 
          fontWeight: 900,
          lineHeight: 1,
          flexShrink: 0
        }}>
          {hasChildren ? (isExpanded ? '-' : '+') : '-'}
        </div>
        <span style={{ whiteSpace: 'normal', overflowWrap: 'break-word', wordBreak: 'break-word', lineHeight: '1.4' }}>{node.label}</span>
      </div>

      {/* Children Container */}
      {hasChildren && isExpanded && (
        <div style={{ 
          position: 'relative', 
          paddingLeft: '1.5rem',
          marginTop: '0.5rem',
          paddingBottom: '0.5rem'
        }}>
          {/* Vertical connecting line dropping down to the last child */}
          <div style={{ 
            position: 'absolute', 
            left: '0.25rem', 
            top: '0', 
            bottom: '1.2rem', // stops at the middle of the last child
            width: '1px', 
            backgroundColor: 'var(--pitch-black)',
            zIndex: 1
          }} />
          
          {node.children.map((child, idx) => (
            <TreeNode 
              key={idx} 
              node={child} 
              level={level + 1} 
              isLast={idx === node.children.length - 1} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

const InteractiveFlowChart = () => {
  return (
    <section className="bg-white" style={{ padding: '4rem 0', borderTop: '1px solid var(--pitch-black)', overflowX: 'hidden' }}>
      <div className="container" style={{ padding: 'clamp(2rem, 5vw, 6rem) clamp(1rem, 3vw, 2rem)' }}>
        <div className="gsap-fade-up" style={{ 
          padding: 'clamp(1rem, 3vw, 2rem)', 
          border: '1px solid var(--pitch-black)', 
          boxShadow: 'var(--hard-shadow)', 
          backgroundColor: '#f8f8f8', // light gray background from design
          overflowX: 'hidden'
        }}>
          <div style={{ width: '100%' }}>
            <TreeNode node={flowChartData} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveFlowChart;
