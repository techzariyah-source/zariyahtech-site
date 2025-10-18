
import React from 'react';

export default function Logo({width=64, height=64}){
  return (
    <svg width={width} height={height} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="12" fill="transparent" />
      <g transform="translate(4,6)">
        <path d="M6 0 L34 0 C38 0 42 3 42 7 L42 44 C42 48 38 51 34 51 L6 51 C2 51 0 48 0 44 L0 7 C0 3 2 0 6 0 Z" fill="transparent" />
        {/* stylized Z with integrated dot */}
        <path d="M8 6 L36 6 C38 6 39.5 7.8 38.5 9.6 L26 30 L38.5 42.4 C39.6 44.2 38.1 46 36 46 L10 46 C8 46 6.5 44.2 7.6 42.4 L19 21 L7.6 9.6 C6.5 7.8 8 6 10 6 Z" fill="url(#g1)" opacity="1"/>
        <circle cx="44" cy="6" r="4" fill="#06b6d4" />
      </g>
    </svg>
  )
}
