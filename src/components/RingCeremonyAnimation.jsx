import React from 'react';
import { motion } from 'framer-motion';

const RingCeremonyAnimation = () => {
  return (
    <div className="relative w-full max-w-[320px] aspect-[4/3] flex items-center justify-center select-none bg-transparent">
      <svg
        viewBox="0 0 360 270"
        className="w-full h-full drop-shadow-[0_14px_28px_rgba(180,83,9,0.14)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="ringAura" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#f1f5f9" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#fffcf7" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="platinumBand" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#e2e8f0" />
            <stop offset="70%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#f8fafc" />
          </linearGradient>

          <linearGradient id="goldBand" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#f59e0b" />
            <stop offset="75%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>

          <linearGradient id="velvetPillow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#be123c" />
            <stop offset="55%" stopColor="#881337" />
            <stop offset="100%" stopColor="#4c0519" />
          </linearGradient>

          <filter id="diamondGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Soft Ambient Halo */}
        <circle cx="180" cy="132" r="118" fill="url(#ringAura)" />

        {/* Subtle Celestial Ring Frame */}
        <circle
          cx="180"
          cy="126"
          r="94"
          stroke="url(#goldBand)"
          strokeWidth="1"
          strokeOpacity="0.4"
          strokeDasharray="3 5"
        />

        {/* Royal Crimson Velvet Ring Cushion */}
        <ellipse cx="180" cy="212" rx="92" ry="18" fill="url(#goldBand)" opacity="0.2" />
        <path
          d="M104 196 Q180 170 256 196 Q246 226 180 226 Q114 226 104 196 Z"
          fill="url(#velvetPillow)"
          stroke="url(#goldBand)"
          strokeWidth="1.6"
        />
        <path
          d="M114 196 Q180 176 246 196"
          stroke="url(#goldBand)"
          strokeWidth="0.9"
          strokeDasharray="3 3"
          opacity="0.7"
          fill="none"
        />
        {/* Golden Corner Tassels */}
        <circle cx="104" cy="196" r="3.5" fill="url(#goldBand)" />
        <circle cx="256" cy="196" r="3.5" fill="url(#goldBand)" />

        {/* Floating Interlocked Jubilee Rings */}
        <motion.g
          animate={{ y: [0, -7, 0] }}
          transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
        >
          {/* Left Ring: Gold Band */}
          <g transform="rotate(-12 154 128)">
            <circle
              cx="154"
              cy="128"
              r="38"
              stroke="url(#goldBand)"
              strokeWidth="9"
              fill="none"
            />
            <circle
              cx="154"
              cy="128"
              r="38"
              stroke="#fef9c3"
              strokeWidth="1.5"
              strokeOpacity="0.8"
              fill="none"
            />
          </g>

          {/* Right Ring: Gleaming Silver Jubilee Band */}
          <g transform="rotate(12 206 128)">
            <circle
              cx="206"
              cy="128"
              r="38"
              stroke="url(#platinumBand)"
              strokeWidth="9"
              fill="none"
            />
            <circle
              cx="206"
              cy="128"
              r="38"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeOpacity="0.9"
              fill="none"
            />
          </g>

          {/* Top Interlocking Arc of Gold Ring so the two rings appear woven together */}
          <path
            d="M174 96 A38 38 0 0 1 190 124"
            stroke="url(#goldBand)"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />

          {/* Solitaire Diamond Crown on Silver Ring */}
          <g transform="translate(216, 86)">
            <polygon
              points="0,-11 10,-2 6,7 -6,7 -10,-2"
              fill="#ffffff"
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <polygon points="0,-11 5,-2 0,7 -5,-2" fill="#e0f2fe" opacity="0.85" />
            <line x1="-10" y1="-2" x2="10" y2="-2" stroke="#cbd5e1" strokeWidth="0.9" />
          </g>

          {/* Animated Starburst Gleam on Diamond */}
          <motion.g
            animate={{ scale: [0.65, 1.35, 0.65], opacity: [0.55, 1, 0.55] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            style={{ transformOrigin: '216px 84px' }}
          >
            <path d="M216 70 L216 98" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M202 84 L230 84" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="216" cy="84" r="3" fill="#ffffff" filter="url(#diamondGlow)" />
          </motion.g>
        </motion.g>

        {/* Floating Golden Sparkles */}
        {[
          { cx: 112, cy: 102, delay: 0 },
          { cx: 248, cy: 106, delay: 0.5 },
          { cx: 180, cy: 62, delay: 1.0 },
          { cx: 132, cy: 162, delay: 1.4 },
          { cx: 230, cy: 162, delay: 1.8 },
        ].map((sp, i) => (
          <motion.g
            key={i}
            animate={{ scale: [0.4, 1.25, 0.4], opacity: [0.2, 1, 0.2] }}
            transition={{ repeat: Infinity, duration: 2.1, delay: sp.delay, ease: 'easeInOut' }}
            style={{ transformOrigin: `${sp.cx}px ${sp.cy}px` }}
          >
            <path
              d={`M${sp.cx} ${sp.cy - 4.5} L${sp.cx + 1.2} ${sp.cy - 1.2} L${sp.cx + 4.5} ${sp.cy} L${sp.cx + 1.2} ${sp.cy + 1.2} L${sp.cx} ${sp.cy + 4.5} L${sp.cx - 1.2} ${sp.cy + 1.2} L${sp.cx - 4.5} ${sp.cy} L${sp.cx - 1.2} ${sp.cy - 1.2} Z`}
              fill="#f59e0b"
            />
          </motion.g>
        ))}
      </svg>
    </div>
  );
};

export default RingCeremonyAnimation;
