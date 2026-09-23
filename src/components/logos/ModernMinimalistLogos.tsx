import React from 'react';

interface SvgLogoProps {
  width?: string | number;
  height?: string | number;
  className?: string;
}

// Option 1: "The Glide Sail"
// Concept: A single, elegant, curved shape representing a sail gliding on water.
// Color: A gradient from a medium blue to a lighter cyan, suggesting water and sky.
const LogoOption1: React.FC<SvgLogoProps> = ({ width = 100, height = 100, className }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className}>
    <title>Glide Sail Logo</title>
    <defs>
      <linearGradient id="glideGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#0077B6', stopOpacity: 1 }} /> {/* Medium Cerulean Blue */}
        <stop offset="100%" style={{ stopColor: '#00B4D8', stopOpacity: 1 }} /> {/* Lighter Sky Blue */}
      </linearGradient>
    </defs>
    <path d="M20 80 C 30 30, 70 30, 80 80 Q 50 95, 20 80 Z" fill="url(#glideGradient)" />
  </svg>
);

// Option 2: "The Helm Current"
// Concept: A stylized representation of a ship's helm merged with a sense of a water current or wave.
// Color: A solid, distinctive deep teal.
const LogoOption2: React.FC<SvgLogoProps> = ({ width = 100, height = 100, className }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className}>
    <title>Helm Current Logo</title>
    <path
      d="M50 10 A 40 40 0 1 0 50 90 A 40 40 0 1 0 50 10 Z M50 20 A 30 30 0 1 1 50 80 A 30 30 0 1 1 50 20 Z M50 35 Q 30 50 50 65 Q 70 50 50 35 Z"
      fill="#00695C" /* Deep Teal */
      fillRule="evenodd" /* For the cutout effect */
    />
  </svg>
);

// Option 3: "The 'S' Voyage"
// Concept: An abstract 'S' (for Skipper or Sailing) that flows like a wave or the path of a journey.
// Color: A vibrant and unique coral.
const LogoOption3: React.FC<SvgLogoProps> = ({ width = 100, height = 100, className }) => (
  <svg width={width} height={height} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className}>
    <title>S Voyage Logo</title>
    <path d="M30 20 C 10 40, 10 60, 30 80 S 70 100, 70 80 C 90 60, 90 40, 70 20 S 30 0, 30 20 Z" fill="#FF7F50" /* Coral */ />
  </svg>
);

// Component to display all new logo options
export const ModernMinimalistLogos: React.FC = () => (
  <div style={{ display: 'flex', gap: '30px', padding: '30px', justifyContent: 'center', alignItems: 'center', background: '#e9e9e9' }}>
    <div style={{ border: '1px solid #bbb', padding: '15px', background: 'white', borderRadius: '8px' }}>
      <p style={{ textAlign: 'center', margin: '0 0 10px 0', fontFamily: 'Arial, sans-serif', fontSize: '14px' }}>1: Glide Sail</p>
      <LogoOption1 />
    </div>
    <div style={{ border: '1px solid #bbb', padding: '15px', background: 'white', borderRadius: '8px' }}>
      <p style={{ textAlign: 'center', margin: '0 0 10px 0', fontFamily: 'Arial, sans-serif', fontSize: '14px' }}>2: Helm Current</p>
      <LogoOption2 />
    </div>
    <div style={{ border: '1px solid #bbb', padding: '15px', background: 'white', borderRadius: '8px' }}>
      <p style={{ textAlign: 'center', margin: '0 0 10px 0', fontFamily: 'Arial, sans-serif', fontSize: '14px' }}>3: 'S' Voyage</p>
      <LogoOption3 />
    </div>
  </div>
);

export default ModernMinimalistLogos;

// How to use an individual logo:
// import { LogoOption1 } from './ModernMinimalistLogos';
// <LogoOption1 width={100} height={100} />
