import React from 'react';

export function CornerOrnament({ className = '', position = 'top-left' }) {
  const transforms = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      className={`ornament-corner ornament-corner--${position} ${className}`}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g transform={`translate(70, 70) ${transforms[position]} translate(-70, -70)`}>
        {/* Outer botanical liyavel curves inspired by Sri Lankan & vintage stationery */}
        <path
          d="M8 128V26C8 16.0589 16.0589 8 26 8H128"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        <path
          d="M16 112V30C16 22.268 22.268 16 30 16H112"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        {/* Corner lotus/acanthus flourish */}
        <path
          d="M22 22C34 22 46 28 52 40C40 46 28 40 22 22Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.7"
        />
        <path
          d="M24 24C24 44 36 58 56 64C42 54 36 42 36 28C44 32 54 30 64 24"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />
        {/* Sweeping leaf tendrils */}
        <path
          d="M52 18C68 18 76 26 86 20C92 16 98 16 104 20"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeOpacity="0.58"
        />
        <path
          d="M18 52C18 68 26 76 20 86C16 92 16 98 20 104"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeOpacity="0.58"
        />
        {/* Small lotus buds */}
        <path
          d="M66 20C70 12 78 12 82 20C78 24 70 24 66 20Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeOpacity="0.65"
        />
        <path
          d="M20 66C12 70 12 78 20 82C24 78 24 70 20 66Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeOpacity="0.65"
        />
        <circle cx="34" cy="34" r="3" fill="currentColor" fillOpacity="0.7" />
        <circle cx="10" cy="10" r="2.2" fill="currentColor" fillOpacity="0.8" />
        <circle cx="118" cy="16" r="1.8" fill="currentColor" fillOpacity="0.55" />
        <circle cx="16" cy="118" r="1.8" fill="currentColor" fillOpacity="0.55" />
      </g>
    </svg>
  );
}

export function CrestDivider({ className = '', variant = 'light' }) {
  return (
    <div className={`crest-divider crest-divider--${variant} ${className}`} aria-hidden="true">
      <span className="crest-divider__line" />
      <svg className="crest-divider__emblem" viewBox="0 0 120 32" fill="none">
        <path
          d="M60 4C64 11 70 15 78 16C70 17 64 21 60 28C56 21 50 17 42 16C50 15 56 11 60 4Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M36 16C26 16 20 10 10 16C20 22 26 16 36 16Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.12"
        />
        <path
          d="M84 16C94 16 100 10 110 16C100 22 94 16 84 16Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.12"
        />
        <circle cx="60" cy="16" r="2.8" fill="currentColor" />
      </svg>
      <span className="crest-divider__line" />
    </div>
  );
}

export function LiteraryBookIllustration({ className = '' }) {
  return (
    <svg
      className={`closing-book-illustration ${className}`}
      viewBox="0 0 220 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Radiant subtle arc */}
      <path
        d="M52 54C64 24 88 12 110 12C132 12 156 24 168 54"
        stroke="#C5A45D"
        strokeWidth="0.9"
        strokeDasharray="3 5"
        strokeOpacity="0.65"
      />
      {/* Crescent moon above book */}
      <path
        d="M114 24C106.5 24 101 29.8 101 36.8C101 43.8 106.5 49.5 114 49.5C116.8 49.5 119.3 48.7 121.4 47.2C115.2 46.8 110.2 41.8 110.2 35.4C110.2 29.8 114 25.2 119.2 23.8C117.6 23.9 115.8 24 114 24Z"
        fill="#C5A45D"
        fillOpacity="0.9"
      />
      <circle cx="129" cy="27" r="1.5" fill="#F7F7F0" fillOpacity="0.85" />
      <circle cx="88" cy="31" r="1.2" fill="#C5A45D" fillOpacity="0.8" />
      <circle cx="136" cy="40" r="1.1" fill="#C5A45D" fillOpacity="0.7" />

      {/* Open book cover base */}
      <path
        d="M22 98C46 88 82 90 110 106C138 90 174 88 198 98L190 66C166 56 134 58 110 74C86 58 54 56 30 66L22 98Z"
        fill="#123D2A"
        stroke="#C5A45D"
        strokeWidth="1.4"
      />
      {/* Left pages */}
      <path
        d="M32 92C56 82 86 84 110 100V72C86 56 56 54 34 64L32 92Z"
        fill="#F7F7F0"
        fillOpacity="0.96"
        stroke="#A8B9A5"
        strokeWidth="0.9"
      />
      {/* Right pages */}
      <path
        d="M188 92C164 82 134 84 110 100V72C134 56 164 54 186 64L188 92Z"
        fill="#EFEFE4"
        fillOpacity="0.96"
        stroke="#A8B9A5"
        strokeWidth="0.9"
      />
      {/* Page ink lines */}
      <path d="M46 72C62 67 80 68 96 76" stroke="#1B563B" strokeWidth="1" strokeOpacity="0.35" strokeLinecap="round" />
      <path d="M45 80C61 75 79 76 95 84" stroke="#1B563B" strokeWidth="1" strokeOpacity="0.28" strokeLinecap="round" />
      <path d="M174 72C158 67 140 68 124 76" stroke="#1B563B" strokeWidth="1" strokeOpacity="0.35" strokeLinecap="round" />
      <path d="M175 80C159 75 141 76 125 84" stroke="#1B563B" strokeWidth="1" strokeOpacity="0.28" strokeLinecap="round" />
      {/* Bookmark ribbon */}
      <path d="M110 96V122L104 116L98 122V96" fill="#C5A45D" fillOpacity="0.9" />
    </svg>
  );
}
