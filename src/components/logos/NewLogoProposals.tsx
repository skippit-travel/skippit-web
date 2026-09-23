import React from 'react';

interface SvgLogoProps {
  width?: string | number;
  height?: string | number;
  className?: string;
}

// Option 1: Abstract Sail & Wave
// Colors: Deep Purple, Lavender, Gold
const LogoOption1: React.FC<SvgLogoProps> = ({ width = 120, height = 120, className }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className}>
    <title>Dynamic Sail Logo</title>
    {/* Main Sail */}
    <path d="M25 85 C 40 40, 45 30, 50 15 L 50 85 Z" fill="#6A0DAD" />
    {/* Jib/Accent Sail */}
    <path d="M50 85 C 60 60, 70 45, 75 30 L 50 85 Z" fill="#B388FF" opacity="0.85" />
    {/* Simplified Hull/Wave */}
    <path d="M15 80 Q 50 95, 85 80 L 85 90 Q 50 105, 15 90 Z" fill="#FFD700" />
  </svg>
);

// Option 2: Minimalist Horizon Anchor
// Colors: Very Dark Teal, Living Coral
const LogoOption2: React.FC<SvgLogoProps> = ({ width = 120, height = 120, className }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className}>
    <title>Horizon Anchor Logo</title>
    {/* Horizon Line */}
    <line x1="10" y1="50" x2="90" y2="50" stroke="#FF6F61" strokeWidth="4" />
    {/* Anchor Shaft */}
    <rect x="47" y="25" width="6" height="40" fill="#004D40" />
    {/* Anchor Ring */}
    <circle cx="50" cy="30" r="8" fill="none" stroke="#004D40" strokeWidth="3.5" />
    {/* Anchor Flukes (Simplified) */}
    <path d="M35 60 Q 50 75, 65 60 L 60 60 Q 50 68, 40 60 Z" fill="#004D40" />
  </svg>
);

// Option 3: Stylized Rudder/Sun
// Colors: Earthy Tan, Dark Slate Blue/Grey
const LogoOption3: React.FC<SvgLogoProps> = ({ width = 120, height = 120, className }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className}>
    <title>Stylized Rudder Sun Logo</title>
    {/* Main Circle (Rudder Body/Sun) */}
    <circle cx="50" cy="50" r="30" fill="#D4A373" />
    {/* Spokes/Handles */}
    <line x1="50" y1="10" x2="50" y2="30" stroke="#4A4E69" strokeWidth="5" strokeLinecap="round" />
    <line x1="50" y1="70" x2="50" y2="90" stroke="#4A4E69" strokeWidth="5" strokeLinecap="round" />
    <line x1="10" y1="50" x2="30" y2="50" stroke="#4A4E69" strokeWidth="5" strokeLinecap="round" />
    <line x1="70" y1="50" x2="90" y2="50" stroke="#4A4E69" strokeWidth="5" strokeLinecap="round" />

    <line x1="29.29" y1="29.29" x2="43.43" y2="43.43" stroke="#4A4E69" strokeWidth="5" strokeLinecap="round" />
    <line x1="70.71" y1="29.29" x2="56.57" y2="43.43" stroke="#4A4E69" strokeWidth="5" strokeLinecap="round" />
    <line x1="29.29" y1="70.71" x2="43.43" y2="56.57" stroke="#4A4E69" strokeWidth="5" strokeLinecap="round" />
    <line x1="70.71" y1="70.71" x2="56.57" y2="56.57" stroke="#4A4E69" strokeWidth="5" strokeLinecap="round" />
    {/* Center Hub */}
    <circle cx="50" cy="50" r="8" fill="#4A4E69" />
  </svg>
);

// A component to display all logo options
export const NewLogoProposals: React.FC = () => (
  <div style={{ display: 'flex', gap: '20px', padding: '20px', justifyContent: 'center', alignItems: 'center', background: '#f0f0f0' }}>
    <div style={{ border: '1px solid #ccc', padding: '10px', background: 'white' }}>
      <p style={{ textAlign: 'center', margin: '0 0 10px 0', fontFamily: 'Arial, sans-serif' }}>Option 1: Dynamic Sail</p>
      <LogoOption1 />
    </div>
    <div style={{ border: '1px solid #ccc', padding: '10px', background: 'white' }}>
      <p style={{ textAlign: 'center', margin: '0 0 10px 0', fontFamily: 'Arial, sans-serif' }}>Option 2: Horizon Anchor</p>
      <LogoOption2 />
    </div>
    <div style={{ border: '1px solid #ccc', padding: '10px', background: 'white' }}>
      <p style={{ textAlign: 'center', margin: '0 0 10px 0', fontFamily: 'Arial, sans-serif' }}>Option 3: Rudder Sun</p>
      <LogoOption3 />
    </div>
  </div>
);

export default NewLogoProposals;

// How to use an individual logo:
// import { LogoOption1 } from './NewLogoProposals';
// <LogoOption1 width={100} height={100} />
