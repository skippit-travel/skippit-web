import React from 'react';

interface SvgLogoProps {
  width?: string | number;
  height?: string | number;
  className?: string;
}

// Option 1: "The Swift Sail"
// Concept: A more dynamic and slightly more detailed sail shape, implying speed and direction.
//          Uses two tones to give a subtle highlight or shadow effect.
// Color: A sharp teal and a slightly lighter variant.
const LogoOption1: React.FC<SvgLogoProps> = ({ width = 100, height = 100, className }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className}>
    <title>Swift Sail Logo</title>
    <path d="M30 90 C 40 40, 50 20, 75 15 L 70 85 C 60 88, 40 92, 30 90 Z" fill="#00A99D" /* Sharp Teal */ />
    <path d="M75 15 C 70 40, 65 60, 70 85 L 65 83 C 58 58, 60 35, 75 15 Z" fill="#4DD0E1" /* Lighter Cyan-Teal for accent */ />
  </svg>
);

// Option 2: "The Abstract Helm Wave"
// Concept: Combines the circular element of a helm with a stylized wave cutting through.
//          The wave is more pronounced than in previous "too simple" attempts.
// Color: A sophisticated deep indigo with a vibrant orange accent for the wave.
const LogoOption2: React.FC<SvgLogoProps> = ({ width = 100, height = 100, className }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className}>
    <title>Abstract Helm Wave Logo</title>
    <circle cx="50" cy="50" r="35" fill="#303F9F" /> {/* Deep Indigo */}
    <path d="M20 55 C 40 40, 60 70, 80 50 L 80 65 C 60 80, 40 50, 20 65 Z" fill="#FF8A65" /* Vibrant Light Orange/Coral */ />
  </svg>
);

// Option 3: "The 'S' Current"
// Concept: An 'S' (Skipper, Sailing, Sea) that is more defined, with a clear start and end,
//          and a sense of powerful movement, like an ocean current. Uses a gradient for depth.
// Color: A gradient from a deep sea green to a lighter mint.
const LogoOption3: React.FC<SvgLogoProps> = ({ width = 100, height = 100, className }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className}>
    <title>S Current Logo</title>
    <defs>
      <linearGradient id="sCurrentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#00796B', stopOpacity: 1 }} /> {/* Deep Sea Green */}
        <stop offset="100%" style={{ stopColor: '#4DB6AC', stopOpacity: 1 }} /> {/* Lighter Mint Green */}
      </linearGradient>
    </defs>
    <path d="M70 20 C 90 35, 90 65, 70 80 S 30 95, 30 80 C 10 65, 10 35, 30 20 S 70 5, 70 20 Z" fill="url(#sCurrentGradient)" />
  </svg>
);

// Component to display all logo options
export const BalancedMinimalistLogos: React.FC = () => (
  <div style={{ display: 'flex', gap: '30px', padding: '30px', justifyContent: 'center', alignItems: 'center', background: '#f0f0f0' }}>
    <div style={{ border: '1px solid #ccc', padding: '15px', background: 'white', borderRadius: '8px' }}>
      <p style={{ textAlign: 'center', margin: '0 0 10px 0', fontFamily: 'Arial, sans-serif', fontSize: '14px' }}>1: Swift Sail</p>
      <LogoOption1 />
    </div>
    <div style={{ border: '1px solid #ccc', padding: '15px', background: 'white', borderRadius: '8px' }}>
      <p style={{ textAlign: 'center', margin: '0 0 10px 0', fontFamily: 'Arial, sans-serif', fontSize: '14px' }}>2: Helm Wave</p>
      <LogoOption2 />
    </div>
    <div style={{ border: '1px solid #ccc', padding: '15px', background: 'white', borderRadius: '8px' }}>
      <p style={{ textAlign: 'center', margin: '0 0 10px 0', fontFamily: 'Arial, sans-serif', fontSize: '14px' }}>3: 'S' Current</p>
      <LogoOption3 />
    </div>
  </div>
);

export default BalancedMinimalistLogos;

// How to use an individual logo:
// import { LogoOption1 } from './BalancedMinimalistLogos';
// <LogoOption1 width={100} height={100} />
