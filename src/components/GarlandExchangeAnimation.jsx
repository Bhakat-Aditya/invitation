import React from 'react';
import { motion } from 'framer-motion';

const GarlandExchangeAnimation = () => {
  return (
    <div className="relative w-full max-w-[320px] aspect-[4/3] flex items-center justify-center select-none bg-transparent">
      <svg
        viewBox="0 0 360 270"
        className="w-full h-full drop-shadow-[0_14px_28px_rgba(190,18,60,0.12)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="mandapAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe4e6" stopOpacity="0.75" />
            <stop offset="55%" stopColor="#fef3c7" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#fffcf7" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="mandapGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          <linearGradient id="garlandCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="50%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>

          <linearGradient id="marigold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="55%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>

        {/* Soft Rose & Gold Halo */}
        <circle cx="180" cy="136" r="118" fill="url(#mandapAura)" />

        {/* Ornate Golden Mandap Frame */}
        <path
          d="M66 232 L66 96 C66 56 118 32 180 32 C242 32 294 56 294 96 L294 232"
          stroke="url(#mandapGold)"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M76 232 L76 100 C76 66 122 44 180 44 C238 44 284 66 284 100 L284 232"
          stroke="url(#mandapGold)"
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity="0.7"
          fill="none"
        />

        {/* Pillar Bases */}
        <rect x="58" y="226" width="16" height="8" rx="2" fill="url(#mandapGold)" />
        <rect x="286" y="226" width="16" height="8" rx="2" fill="url(#mandapGold)" />

        {/* Top Crown Finial */}
        <circle cx="180" cy="32" r="5" fill="#fffdf7" stroke="url(#mandapGold)" strokeWidth="1.8" />

        {/* Hanging Marigold & Temple Bell Toran */}
        {[106, 143, 180, 217, 254].map((x, idx) => {
          const drop = idx === 2 ? 22 : idx % 2 === 1 ? 16 : 12;
          return (
            <g key={x}>
              <line x1={x} y1="48" x2={x} y2={48 + drop} stroke="url(#mandapGold)" strokeWidth="1.2" />
              <circle cx={x} cy={48 + drop} r="3.5" fill="url(#marigold)" />
              <path
                d={`M${x - 4} ${54 + drop} L${x + 4} ${54 + drop} L${x + 5.5} ${60 + drop} L${x - 5.5} ${60 + drop} Z`}
                fill="url(#mandapGold)"
              />
            </g>
          );
        })}

        {/* Left Varmala Garland (Swaying Gracefully) */}
        <motion.g
          animate={{ rotate: [-2.5, 2.5, -2.5] }}
          transition={{ repeat: Infinity, duration: 3.6, ease: 'easeInOut' }}
          style={{ transformOrigin: '148px 92px' }}
        >
          {/* Braided Garland Loop */}
          <path
            d="M126 94 C106 146 118 202 150 206 C182 202 194 146 174 94"
            stroke="#fffdf7"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M126 94 C106 146 118 202 150 206 C182 202 194 146 174 94"
            stroke="url(#garlandCrimson)"
            strokeWidth="7.5"
            strokeDasharray="6 7"
            strokeLinecap="round"
            fill="none"
          />
          {/* Marigold & Jasmine Pearls */}
          {[
            [118, 124],
            [115, 152],
            [124, 180],
            [150, 206],
            [176, 180],
            [185, 152],
            [182, 124],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={i === 3 ? 5.5 : 4}
              fill={i % 2 === 0 ? 'url(#marigold)' : '#fffdf7'}
              stroke="#d97706"
              strokeWidth="0.6"
            />
          ))}
          {/* Bottom Tassel */}
          <path d="M150 211 L145 224 L155 224 Z" fill="url(#mandapGold)" />
        </motion.g>

        {/* Right Varmala Garland (Intertwined & Counter-Swaying) */}
        <motion.g
          animate={{ rotate: [2.5, -2.5, 2.5] }}
          transition={{ repeat: Infinity, duration: 3.6, ease: 'easeInOut' }}
          style={{ transformOrigin: '212px 92px' }}
        >
          <path
            d="M186 94 C166 146 178 202 210 206 C242 202 254 146 234 94"
            stroke="#fffdf7"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M186 94 C166 146 178 202 210 206 C242 202 254 146 234 94"
            stroke="url(#garlandCrimson)"
            strokeWidth="7.5"
            strokeDasharray="6 7"
            strokeLinecap="round"
            fill="none"
          />
          {[
            [178, 124],
            [175, 152],
            [184, 180],
            [210, 206],
            [236, 180],
            [245, 152],
            [242, 124],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={i === 3 ? 5.5 : 4}
              fill={i % 2 === 0 ? 'url(#marigold)' : '#fffdf7'}
              stroke="#d97706"
              strokeWidth="0.6"
            />
          ))}
          <path d="M210 211 L205 224 L215 224 Z" fill="url(#mandapGold)" />
        </motion.g>

        {/* Glowing Center Heart Emblem Where Both Garlands Meet */}
        <motion.g
          animate={{ scale: [0.95, 1.15, 0.95] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          style={{ transformOrigin: '180px 144px' }}
        >
          <circle cx="180" cy="144" r="14" fill="#fffdf7" stroke="url(#mandapGold)" strokeWidth="1.5" />
          <path
            d="M180 140 C177.5 135.5 171.5 136 171.5 141.5 C171.5 146.5 180 152 180 152 C180 152 188.5 146.5 188.5 141.5 C188.5 136 182.5 135.5 180 140 Z"
            fill="url(#garlandCrimson)"
          />
        </motion.g>

        {/* Drifting Rose & Marigold Petals */}
        {[
          { x: 130, y: 78, delay: 0, color: '#e11d48' },
          { x: 180, y: 72, delay: 0.7, color: '#f59e0b' },
          { x: 230, y: 80, delay: 1.3, color: '#fb7185' },
          { x: 158, y: 84, delay: 1.9, color: '#f59e0b' },
        ].map((p, idx) => (
          <motion.ellipse
            key={idx}
            cx={p.x}
            cy={p.y}
            rx="4"
            ry="2.2"
            fill={p.color}
            animate={{
              y: [0, 145],
              x: [0, idx % 2 === 0 ? 12 : -12, 0],
              rotate: [0, 180],
              opacity: [0, 0.9, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
              delay: p.delay,
              ease: 'linear',
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default GarlandExchangeAnimation;
