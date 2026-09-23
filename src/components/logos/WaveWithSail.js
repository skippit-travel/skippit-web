const WaveWithSail = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    {/* Base wave shape */}
    <path d="M20 80 Q40 60 60 80 Q80 100 100 80 Q110 70 110 90 Q90 110 60 100 Q30 90 20 80 Z" fill="#FF6B5A" />

    {/* Curved sail */}
    <path d="M50 30 Q70 20 80 40 Q75 60 60 65 Q45 55 50 30 Z" fill="#4ECDC4" />
  </svg>
);

export default WaveWithSail;
