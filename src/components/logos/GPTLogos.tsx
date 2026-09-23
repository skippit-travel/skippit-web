import React from 'react';

const LogoOption1: React.FC = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="48" stroke="#3ABFF8" strokeWidth="4" />
      <path d="M30 65C35 55 65 55 70 65" stroke="#3ABFF8" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 55L45 20L55 20L50 55Z" fill="#3A86FF" />
    </svg>
  );
};

const LogoOption2: React.FC = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="48" stroke="#FF6F61" strokeWidth="4" />
      <circle cx="50" cy="35" r="8" fill="#FF6F61" />
      <path d="M30 60C40 50 60 50 70 60" stroke="#FF6F61" strokeWidth="4" strokeLinecap="round" />
      <path d="M30 70C40 60 60 60 70 70" stroke="#FF6F61" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
};

const LogoOption3: React.FC = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="48" stroke="#6B705C" strokeWidth="4" />
      <path d="M50 55L40 25L60 25L50 55Z" fill="#6B705C" />
      <path d="M30 70C40 60 60 60 70 70" stroke="#6B705C" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
};

const GPTLogos = () => {
  return (
    <div>
      <LogoOption1 />
      <LogoOption2 />
      <LogoOption3 />
    </div>
  );
};

export default GPTLogos;
