import React from 'react';
import { motion } from 'framer-motion';

const CakeCuttingAnimation = () => {
  return (
    <div className="relative w-full max-w-[340px] sm:max-w-[400px] aspect-[4/3] flex items-center justify-center select-none bg-transparent">
      <svg
        viewBox="0 0 400 320"
        className="w-full h-full drop-shadow-[0_15px_30px_rgba(217,119,6,0.18)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Radiant Liquid Gold Gradient */}
          <linearGradient id="vibrantGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="70%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          {/* Rich Royal Crimson/Ruby Gradient */}
          <linearGradient id="royalRuby" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="40%" stopColor="#be123c" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>

          {/* Royal Ivory & Gold Sherwani */}
          <linearGradient id="royalSherwani" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>

          {/* Celebratory Vanilla Cake */}
          <linearGradient id="festiveCake" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#fffbeb" />
          </linearGradient>

          <filter id="candleGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Stage Base with Golden Ring */}
        <ellipse cx="200" cy="285" rx="170" ry="24" fill="#fef3c7" stroke="url(#vibrantGold)" strokeWidth="2.5" />
        <ellipse cx="200" cy="280" rx="150" ry="19" fill="#ffffff" stroke="url(#vibrantGold)" strokeWidth="1.2" strokeDasharray="4 4" />

        {/* Stage Table draped in Royal Ruby & Gold */}
        <path d="M142 235 L258 235 L272 285 L128 285 Z" fill="url(#royalRuby)" stroke="url(#vibrantGold)" strokeWidth="1.5" />
        <path d="M138 235 Q200 246 262 235 L257 246 Q200 258 143 246 Z" fill="url(#vibrantGold)" />

        {/* 3-Tier Anniversary Cake */}
        {/* Bottom Tier */}
        <rect x="166" y="200" width="68" height="28" rx="4" fill="url(#festiveCake)" stroke="url(#vibrantGold)" strokeWidth="1.5" />
        <ellipse cx="200" cy="200" rx="34" ry="6" fill="#ffffff" />
        <line x1="166" y1="214" x2="234" y2="214" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 2" />

        {/* Middle Tier */}
        <rect x="176" y="174" width="48" height="26" rx="3" fill="url(#festiveCake)" stroke="url(#vibrantGold)" strokeWidth="1.5" />
        <ellipse cx="200" cy="174" rx="24" ry="5" fill="#ffffff" />
        <line x1="176" y1="187" x2="224" y2="187" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="3 2" />

        {/* Top Tier */}
        <rect x="186" y="152" width="28" height="22" rx="2.5" fill="url(#festiveCake)" stroke="url(#vibrantGold)" strokeWidth="1.5" />
        <ellipse cx="200" cy="152" rx="14" ry="4" fill="#ffffff" />

        {/* "25" Golden Cake Topper */}
        <text x="200" y="144" textAnchor="middle" fill="url(#vibrantGold)" fontSize="13" fontWeight="bold" fontFamily="Cinzel, serif" filter="drop-shadow(0 1px 2px rgba(180,83,9,0.4))">
          25
        </text>

        {/* Glowing Flickering Candle Flames */}
        <line x1="192" y1="152" x2="192" y2="146" stroke="#f59e0b" strokeWidth="1.5" />
        <line x1="208" y1="152" x2="208" y2="146" stroke="#f59e0b" strokeWidth="1.5" />
        
        <motion.path
          d="M192 145 C190 141 190 138 192 135 C194 138 194 141 192 145 Z"
          fill="#f59e0b"
          filter="url(#candleGlow)"
          animate={{ scale: [1, 1.3, 0.95, 1], y: [0, -1.5, 0] }}
          transition={{ repeat: Infinity, duration: 0.6 }}
        />
        <motion.path
          d="M208 145 C206 141 206 138 208 135 C210 138 210 141 208 145 Z"
          fill="#f59e0b"
          filter="url(#candleGlow)"
          animate={{ scale: [0.95, 1.25, 1, 0.95], y: [0, -1.5, 0] }}
          transition={{ repeat: Infinity, duration: 0.5, delay: 0.2 }}
        />

        {/* Male Character (Dad - Left in Royal Gold & Ivory Sherwani) */}
        <path d="M125 125 L158 125 L168 250 L115 250 Z" fill="url(#royalSherwani)" stroke="url(#vibrantGold)" strokeWidth="1.5" />
        {/* Stole */}
        <path d="M130 125 Q125 185 120 250 L127 250 Q134 185 136 125 Z" fill="url(#royalRuby)" stroke="url(#vibrantGold)" strokeWidth="0.8" />

        {/* Head & Hair */}
        <ellipse cx="141" cy="100" rx="13" ry="15" fill="#fbd5b5" />
        <path d="M128 98 C128 88 154 88 154 98 C152 90 148 85 141 85 C134 85 130 90 128 98 Z" fill="#1c1917" />
        {/* Smile & Eyes */}
        <path d="M137 103 Q141 107 145 103" stroke="#1c1917" strokeWidth="1.4" fill="none" />
        <circle cx="136" cy="97" r="1.3" fill="#1c1917" />
        <circle cx="146" cy="97" r="1.3" fill="#1c1917" />
        <path d="M135 102 Q141 100 147 102" stroke="#1c1917" strokeWidth="1.2" fill="none" />

        {/* Female Character (Mom - Right in Rich Royal Crimson Banarasi Saree & Gold Zari) */}
        <path d="M242 127 L275 127 L285 250 L232 250 Z" fill="url(#royalRuby)" stroke="url(#vibrantGold)" strokeWidth="1.5" />
        {/* Gold Zari Pallu */}
        <path d="M247 127 Q265 175 284 225 L275 235 Q256 175 242 130 Z" fill="url(#vibrantGold)" />

        {/* Head, Hair Bun & Red Bindi */}
        <ellipse cx="258" cy="100" rx="12" ry="14" fill="#fbd5b5" />
        <ellipse cx="269" cy="101" rx="5.5" ry="7.5" fill="#1c1917" />
        <path d="M246 98 C246 88 270 88 270 98 C268 90 264 86 258 86 C252 86 248 90 246 98 Z" fill="#1c1917" />
        {/* Bindi & Sindoor */}
        <circle cx="258" cy="96" r="1.5" fill="#e11d48" />
        <line x1="258" y1="87" x2="258" y2="92" stroke="#e11d48" strokeWidth="1.5" />
        {/* Smile & Eyes */}
        <path d="M255 103 Q258 107 261 103" stroke="#1c1917" strokeWidth="1.4" fill="none" />
        <circle cx="254" cy="97" r="1.3" fill="#1c1917" />
        <circle cx="262" cy="97" r="1.3" fill="#1c1917" />
        {/* Gold Earring */}
        <polygon points="244,104 242,110 246,110" fill="url(#vibrantGold)" />

        {/* Cutting Knife Motion (Hands moving together in love) */}
        <motion.g
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        >
          {/* Dad's Arm */}
          <path d="M152 140 Q175 165 195 182" stroke="url(#royalSherwani)" strokeWidth="7" strokeLinecap="round" fill="none" />
          <ellipse cx="195" cy="182" rx="4" ry="4" fill="#fbd5b5" />

          {/* Mom's Arm */}
          <path d="M248 140 Q225 165 203 182" stroke="url(#royalRuby)" strokeWidth="7" strokeLinecap="round" fill="none" />
          <ellipse cx="203" cy="182" rx="4" ry="4" fill="#fbd5b5" />

          {/* Knife */}
          <polygon points="195,184 205,181 197,215 194,213" fill="#ffffff" stroke="url(#vibrantGold)" strokeWidth="1" />
          <rect x="195" y="176" width="5" height="8" rx="1" fill="url(#vibrantGold)" />
        </motion.g>

        {/* Vibrant Floating Heart */}
        <motion.path
          d="M200 123 C197 117 190 117 190 124 C190 130 200 136 200 136 C200 136 210 130 210 124 C210 117 203 117 200 123 Z"
          fill="#e11d48"
          filter="drop-shadow(0 2px 5px rgba(225,29,72,0.4))"
          animate={{ y: [0, -14, 0], scale: [0.95, 1.25, 0.95] }}
          transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
};

export default CakeCuttingAnimation;
