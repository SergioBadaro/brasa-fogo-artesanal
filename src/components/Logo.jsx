import React from 'react';

export default function Logo({ className = "w-12 h-12", showText = true }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 220 220"
        className={className}
        aria-label="Logo Brasa & Fogo Burger"
      >
        <defs>
          <linearGradient id="fireGradNav" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c74607" />
            <stop offset="50%" stopColor="#ff7b10" />
            <stop offset="100%" stopColor="#ffc070" />
          </linearGradient>
          <linearGradient id="bunGradNav" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>
        <circle cx="110" cy="110" r="102" fill="#18181b" stroke="url(#fireGradNav)" strokeWidth="7" />
        <circle cx="110" cy="110" r="90" fill="none" stroke="#ff7b10" strokeWidth="2" strokeDasharray="6 4" opacity="0.65" />
        <path d="M110 24 C122 45, 145 55, 140 82 C137 95, 125 102, 110 102 C95 102, 83 95, 80 82 C75 55, 98 45, 110 24 Z" fill="url(#fireGradNav)" />
        <path d="M110 42 C117 56, 128 63, 125 79 C123 87, 117 92, 110 92 C103 92, 97 87, 95 79 C92 63, 103 56, 110 42 Z" fill="#fef3c7" opacity="0.85" />
        <path d="M56 105 C56 82, 164 82, 164 105 Z" fill="url(#bunGradNav)" />
        <ellipse cx="90" cy="92" rx="3" ry="1.8" fill="#fef3c7" transform="rotate(-15 90 92)" />
        <ellipse cx="112" cy="89" rx="3" ry="1.8" fill="#fef3c7" />
        <ellipse cx="132" cy="93" rx="3" ry="1.8" fill="#fef3c7" transform="rotate(15 132 93)" />
        <path d="M52 108 L168 108 L162 116 L142 113 L126 123 L110 113 L92 121 L74 113 L58 116 Z" fill="#facc15" />
        <rect x="50" y="116" width="120" height="16" rx="8" fill="#451a03" />
        <line x1="65" y1="120" x2="75" y2="128" stroke="#1c1917" strokeWidth="3" strokeLinecap="round" />
        <line x1="95" y1="120" x2="105" y2="128" stroke="#1c1917" strokeWidth="3" strokeLinecap="round" />
        <line x1="125" y1="120" x2="135" y2="128" stroke="#1c1917" strokeWidth="3" strokeLinecap="round" />
        <line x1="148" y1="120" x2="156" y2="128" stroke="#1c1917" strokeWidth="3" strokeLinecap="round" />
        <path d="M56 135 L164 135 C164 146, 152 150, 110 150 C68 150, 56 146, 56 135 Z" fill="url(#bunGradNav)" />
        <text x="110" y="175" textAnchor="middle" fill="#ffffff" fontFamily="Oswald, sans-serif" fontWeight="700" fontSize="21" letterSpacing="2">BRASA &amp; FOGO</text>
        <text x="110" y="191" textAnchor="middle" fill="#ff9a37" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="9" letterSpacing="3.5">CRAFT BURGER</text>
      </svg>
      {showText && (
        <div className="leading-tight">
          <span className="block font-display text-xl sm:text-2xl font-bold tracking-wider text-white uppercase">
            Brasa <span className="text-ember-500">&amp;</span> Fogo
          </span>
          <span className="block text-[10px] sm:text-xs font-semibold tracking-[0.25em] text-amber-400/90 uppercase">
            Hamburgueria Artesanal
          </span>
        </div>
      )}
    </div>
  );
}
