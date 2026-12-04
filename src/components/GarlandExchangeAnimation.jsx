import React from 'react';
import { motion } from 'framer-motion';

const GarlandExchangeAnimation = () => {
  return (
    <div className="relative w-full max-w-[340px] sm:max-w-[400px] aspect-[4/3] flex items-center justify-center select-none bg-transparent">
      <svg
        viewBox="0 0 400 320"
        className="w-full h-full drop-shadow-[0_15px_30px_rgba(217,119,6,0.18)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="vibrantGold2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="70%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          <linearGradient id="royalRuby2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="40%" stopColor="#be123c" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>

          <linearGradient id="royalSherwani2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>

          <linearGradient id="roseGarlandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="50%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#9f1239" />
          </linearGradient>
        </defs>

        {/* Mandap Golden Pillars */}
        <rect x="52" y="55" width="12" height="230" rx="3" fill="#fef3c7" stroke="url(#vibrantGold2)" strokeWidth="1.5" />
        <rect x="336" y="55" width="12" height="230" rx="3" fill="#fef3c7" stroke="url(#vibrantGold2)" strokeWidth="1.5" />
        
        {/* Mandap Floral Arch */}
        <path d="M52 65 Q200 25 348 65" stroke="url(#vibrantGold2)" strokeWidth="5" fill="none" />
        <path d="M52 70 Q200 35 348 70" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 4" fill="none" />

        {/* Hanging Floral Bell Garlands */}
        {[85, 125, 165, 200, 235, 275, 315].map((x, i) => (
          <g key={i}>
            <line x1={x} y1="55" x2={x} y2={74 + (i % 2) * 6} stroke="#d97706" strokeWidth="1" />
            <circle cx={x} cy={76 + (i % 2) * 6} r="3.5" fill="#f59e0b" />
            <circle cx={x} cy={83 + (i % 2) * 6} r="3" fill="#be123c" />
          </g>
        ))}

        {/* Stage Base */}
        <ellipse cx="200" cy="285" rx="170" ry="24" fill="#fef3c7" stroke="url(#vibrantGold2)" strokeWidth="2.5" />
        <ellipse cx="200" cy="280" rx="150" ry="19" fill="#ffffff" stroke="url(#vibrantGold2)" strokeWidth="1.2" strokeDasharray="4 4" />

        {/* Male Character (Dad - Left) */}
        <path d="M130 128 L165 128 L175 275 L118 275 Z" fill="url(#royalSherwani2)" stroke="url(#vibrantGold2)" strokeWidth="1.5" />
        {/* Stole */}
        <path d="M135 128 Q130 185 125 275 L132 275 Q140 185 142 128 Z" fill="url(#royalRuby2)" stroke="url(#vibrantGold2)" strokeWidth="0.8" />

        {/* Head & Facial details */}
        <ellipse cx="147" cy="100" rx="13" ry="15" fill="#fbd5b5" />
        <path d="M134 98 C134 88 160 88 160 98 C158 90 154 85 147 85 C140 85 136 90 134 98 Z" fill="#1c1917" />
        <path d="M144 103 Q148 107 152 103" stroke="#1c1917" strokeWidth="1.4" fill="none" />
        <circle cx="143" cy="97" r="1.3" fill="#1c1917" />
        <circle cx="151" cy="97" r="1.3" fill="#1c1917" />
        <path d="M142 102 Q147 100 152 102" stroke="#1c1917" strokeWidth="1.2" fill="none" />

        {/* Female Character (Mom - Right) */}
        <path d="M235 128 L270 128 L282 275 L222 275 Z" fill="url(#royalRuby2)" stroke="url(#vibrantGold2)" strokeWidth="1.5" />
        <path d="M240 128 Q262 175 280 240 L272 250 Q250 175 235 131 Z" fill="url(#vibrantGold2)" />

        {/* Head, Bun, Sindoor & Bindi */}
        <ellipse cx="253" cy="100" rx="12" ry="14" fill="#fbd5b5" />
        <ellipse cx="264" cy="101" rx="5.5" ry="7.5" fill="#1c1917" />
        <path d="M241 98 C241 88 265 88 265 98 C263 90 259 86 253 86 C247 86 243 90 241 98 Z" fill="#1c1917" />
        <circle cx="253" cy="96" r="1.5" fill="#e11d48" />
        <line x1="253" y1="87" x2="253" y2="92" stroke="#e11d48" strokeWidth="1.5" />
        <path d="M249 103 Q252 107 255 103" stroke="#1c1917" strokeWidth="1.4" fill="none" />
        <circle cx="249" cy="97" r="1.3" fill="#1c1917" />
        <circle cx="256" cy="97" r="1.3" fill="#1c1917" />
        <polygon points="241,104 239,110 243,110" fill="url(#vibrantGold2)" />

        {/* Animated Garland 1 (Dad Placing Garland on Mom) */}
        <motion.g
          animate={{ y: [0, -9, 0] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
        >
          <path d="M158 142 Q185 132 215 128" stroke="url(#royalSherwani2)" strokeWidth="7" strokeLinecap="round" fill="none" />
          <ellipse cx="215" cy="128" rx="4" ry="4" fill="#fbd5b5" />

          {/* Red Rose & Golden Marigold Garland */}
          <path
            d="M178 148 C192 195 238 195 252 148"
            stroke="url(#roseGarlandGrad)"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="184" cy="162" r="3" fill="#f59e0b" />
          <circle cx="200" cy="182" r="3.5" fill="#fef08a" />
          <circle cx="216" cy="189" r="3.5" fill="#f59e0b" />
          <circle cx="232" cy="182" r="3.5" fill="#fef08a" />
          <circle cx="246" cy="162" r="3" fill="#f59e0b" />
        </motion.g>

        {/* Animated Garland 2 (Mom Placing Garland on Dad) */}
        <motion.g
          animate={{ y: [0, -9, 0] }}
          transition={{ repeat: Infinity, duration: 2.8, delay: 0.5, ease: 'easeInOut' }}
        >
          <path d="M242 142 Q215 132 185 128" stroke="url(#royalRuby2)" strokeWidth="7" strokeLinecap="round" fill="none" />
          <ellipse cx="185" cy="128" rx="4" ry="4" fill="#fbd5b5" />

          {/* Red Rose & Golden Marigold Garland */}
          <path
            d="M148 148 C162 195 208 195 222 148"
            stroke="url(#roseGarlandGrad)"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="154" cy="162" r="3" fill="#f59e0b" />
          <circle cx="170" cy="182" r="3.5" fill="#fef08a" />
          <circle cx="186" cy="189" r="3.5" fill="#f59e0b" />
          <circle cx="202" cy="182" r="3.5" fill="#fef08a" />
          <circle cx="216" cy="162" r="3" fill="#f59e0b" />
        </motion.g>

        {/* Vibrant Animated Falling Rose & Marigold Petals */}
        {[
          { x: 185, delay: 0, dur: 2.5, color: '#e11d48' },
          { x: 200, delay: 0.9, dur: 2.2, color: '#f59e0b' },
          { x: 215, delay: 1.5, dur: 2.6, color: '#e11d48' },
          { x: 170, delay: 1.8, dur: 2.4, color: '#f59e0b' },
          { x: 230, delay: 0.4, dur: 2.7, color: '#be123c' },
        ].map((p, idx) => (
          <motion.ellipse
            key={idx}
            cx={p.x}
            cy="65"
            rx="4"
            ry="2.5"
            fill={p.color}
            animate={{
              y: [0, 210],
              x: [0, (idx % 2 === 0 ? 12 : -12), 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: p.dur,
              delay: p.delay,
              ease: 'linear',
            }}
          />
        ))}

        {/* Central Loving Red Heart */}
        <motion.path
          d="M200 120 C197 114 190 114 190 121 C190 127 200 133 200 133 C200 133 210 127 210 121 C210 114 203 114 200 120 Z"
          fill="#e11d48"
          filter="drop-shadow(0 2px 4px rgba(225,29,72,0.4))"
          animate={{ scale: [1, 1.25, 1], y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
};

export default GarlandExchangeAnimation;
