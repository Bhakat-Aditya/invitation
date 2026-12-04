import React from 'react';
import { motion } from 'framer-motion';

const RingCeremonyAnimation = () => {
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
          <linearGradient id="ringGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="70%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          {/* Gleaming Silver Jubilee Gradient */}
          <linearGradient id="silverJubilee" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#f1f5f9" />
            <stop offset="70%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>

          {/* Royal Ruby Gradient */}
          <linearGradient id="ringRuby" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="40%" stopColor="#be123c" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>

          {/* Royal Ivory Sherwani */}
          <linearGradient id="ringSherwani" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>

          <filter id="ringGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Stage Base */}
        <ellipse cx="200" cy="285" rx="170" ry="24" fill="#fef3c7" stroke="url(#ringGold)" strokeWidth="2.5" />
        <ellipse cx="200" cy="280" rx="150" ry="19" fill="#ffffff" stroke="url(#ringGold)" strokeWidth="1.2" strokeDasharray="4 4" />

        {/* Velvet Platter Pedestal */}
        <ellipse cx="200" cy="265" rx="42" ry="10" fill="#fef3c7" stroke="url(#ringGold)" strokeWidth="1.2" />
        <path d="M168 265 L174 285 L226 285 L232 265 Z" fill="url(#ringRuby)" />

        {/* Velvet Heart Ring Box */}
        <path
          d="M200 252 C194 246 182 246 182 254 C182 262 200 270 200 270 C200 270 218 262 218 254 C218 246 206 246 200 252 Z"
          fill="url(#ringRuby)"
          stroke="url(#ringGold)"
          strokeWidth="1"
        />
        <ellipse cx="200" cy="256" rx="12" ry="4" fill="#581c87" opacity="0.6" />

        {/* Resting 2nd Silver Band inside Box */}
        <ellipse cx="200" cy="255" rx="6" ry="2.5" fill="none" stroke="url(#silverJubilee)" strokeWidth="2" />
        <circle cx="200" cy="253.5" r="1.5" fill="#ffffff" filter="url(#ringGlow)" />

        {/* Male Character (Dad - Left) */}
        <path d="M125 125 L158 125 L168 250 L115 250 Z" fill="url(#ringSherwani)" stroke="url(#ringGold)" strokeWidth="1.5" />
        <path d="M130 125 Q125 185 120 250 L127 250 Q134 185 136 125 Z" fill="url(#ringRuby)" stroke="url(#ringGold)" strokeWidth="0.8" />

        {/* Head, Hair & Facial features */}
        <ellipse cx="141" cy="100" rx="13" ry="15" fill="#fbd5b5" />
        <path d="M128 98 C128 88 154 88 154 98 C152 90 148 85 141 85 C134 85 130 90 128 98 Z" fill="#1c1917" />
        <path d="M137 103 Q141 107 145 103" stroke="#1c1917" strokeWidth="1.4" fill="none" />
        <circle cx="136" cy="97" r="1.3" fill="#1c1917" />
        <circle cx="146" cy="97" r="1.3" fill="#1c1917" />
        <path d="M135 102 Q141 100 147 102" stroke="#1c1917" strokeWidth="1.2" fill="none" />

        {/* Female Character (Mom - Right) */}
        <path d="M242 127 L275 127 L285 250 L232 250 Z" fill="url(#ringRuby)" stroke="url(#ringGold)" strokeWidth="1.5" />
        <path d="M247 127 Q265 175 284 225 L275 235 Q256 175 242 130 Z" fill="url(#ringGold)" />

        {/* Head, Hair Bun, Bindi & Sindoor */}
        <ellipse cx="258" cy="100" rx="12" ry="14" fill="#fbd5b5" />
        <ellipse cx="269" cy="101" rx="5.5" ry="7.5" fill="#1c1917" />
        <path d="M246 98 C246 88 270 88 270 98 C268 90 264 86 258 86 C252 86 248 90 246 98 Z" fill="#1c1917" />
        <circle cx="258" cy="96" r="1.5" fill="#e11d48" />
        <line x1="258" y1="87" x2="258" y2="92" stroke="#e11d48" strokeWidth="1.5" />
        <path d="M255 103 Q258 107 261 103" stroke="#1c1917" strokeWidth="1.4" fill="none" />
        <circle cx="254" cy="97" r="1.3" fill="#1c1917" />
        <circle cx="262" cy="97" r="1.3" fill="#1c1917" />
        <polygon points="244,104 242,110 246,110" fill="url(#ringGold)" />

        {/* Mom's Receiving Arm (Held gracefully open) */}
        <path d="M248 140 Q225 175 208 185" stroke="url(#ringRuby)" strokeWidth="7" strokeLinecap="round" fill="none" />
        {/* Mom's Hand & Fingers */}
        <ellipse cx="206" cy="186" rx="4.5" ry="4" fill="#fbd5b5" />
        <line x1="206" y1="184" x2="198" y2="183" stroke="#fbd5b5" strokeWidth="3" strokeLinecap="round" />
        <line x1="206" y1="186" x2="197" y2="186" stroke="#fbd5b5" strokeWidth="3" strokeLinecap="round" />
        <line x1="206" y1="188" x2="199" y2="189" stroke="#fbd5b5" strokeWidth="2.5" strokeLinecap="round" />

        {/* Dad's Arm Putting Ring On Mom's Finger (Animated Motion) */}
        <motion.g
          animate={{ x: [0, 4, 0], y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
        >
          {/* Dad's Arm */}
          <path d="M152 140 Q170 172 192 183" stroke="url(#ringSherwani)" strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Dad's Fingers holding the ring */}
          <ellipse cx="193" cy="183" rx="4.5" ry="4" fill="#fbd5b5" />
          <path d="M193 182 Q196 181 199 184" stroke="#fbd5b5" strokeWidth="3" strokeLinecap="round" fill="none" />

          {/* The Silver Diamond Anniversary Ring */}
          <ellipse
            cx="198"
            cy="185"
            rx="4.5"
            ry="7"
            fill="none"
            stroke="url(#silverJubilee)"
            strokeWidth="2.5"
          />

          {/* Sparkling Diamond Solitaire */}
          <polygon
            points="198,176 201,179 198,182 195,179"
            fill="#ffffff"
            stroke="url(#silverJubilee)"
            strokeWidth="0.8"
          />

          {/* Diamond Gleam / Star Flare */}
          <motion.g
            animate={{ scale: [0.7, 1.4, 0.7], opacity: [0.6, 1, 0.6] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
          >
            <path d="M198 174 L198 184" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M193 179 L203 179" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="198" cy="179" r="2.5" fill="#ffffff" filter="url(#ringGlow)" />
          </motion.g>
        </motion.g>

        {/* Sparkles Emitting from the Ring Ceremony */}
        {[
          { x: 188, y: 168, delay: 0 },
          { x: 210, y: 172, delay: 0.4 },
          { x: 196, y: 196, delay: 0.8 },
          { x: 204, y: 162, delay: 1.2 },
        ].map((sp, i) => (
          <motion.circle
            key={i}
            cx={sp.x}
            cy={sp.y}
            r="2"
            fill="#fef08a"
            filter="url(#ringGlow)"
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.8,
              delay: sp.delay,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Floating Red Love Heart */}
        <motion.path
          d="M200 120 C197 114 190 114 190 121 C190 127 200 133 200 133 C200 133 210 127 210 121 C210 114 203 114 200 120 Z"
          fill="#e11d48"
          filter="drop-shadow(0 2px 4px rgba(225,29,72,0.4))"
          animate={{ scale: [1, 1.25, 1], y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
};

export default RingCeremonyAnimation;
