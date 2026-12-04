import React from 'react';
import { motion } from 'framer-motion';

const CakeCuttingAnimation = () => {
  return (
    <div className="relative w-full max-w-[320px] aspect-[4/3] flex items-center justify-center select-none bg-transparent">
      <svg
        viewBox="0 0 360 270"
        className="w-full h-full drop-shadow-[0_14px_28px_rgba(180,83,9,0.14)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="cakeAura" cx="50%" cy="52%" r="48%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#fde68a" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#fffcf7" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="cakeGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="35%" stopColor="#f59e0b" />
            <stop offset="70%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>

          <linearGradient id="cakeCream" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="45%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>

          <linearGradient id="cakeRose" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="50%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>

          <linearGradient id="bladeSilver" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>

          <filter id="warmGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Soft Ambient Golden Glow */}
        <circle cx="180" cy="140" r="120" fill="url(#cakeAura)" />

        {/* Decorative Botanical Arch Frame */}
        <path
          d="M78 218 A112 112 0 1 1 282 218"
          stroke="url(#cakeGold)"
          strokeWidth="1"
          strokeOpacity="0.45"
          strokeDasharray="3 5"
        />

        {/* Golden Pedestal Stand */}
        <ellipse cx="180" cy="232" rx="68" ry="10" fill="url(#cakeGold)" opacity="0.22" />
        <path d="M158 212 L202 212 L194 230 L166 230 Z" fill="url(#cakeGold)" />
        <ellipse cx="180" cy="230" rx="34" ry="6" fill="url(#cakeGold)" />
        <ellipse cx="180" cy="212" rx="82" ry="12" fill="url(#cakeGold)" />
        <ellipse cx="180" cy="210" rx="76" ry="9" fill="#fffdf7" />

        {/* Bottom Tier */}
        <path
          d="M118 170 L118 206 C118 213 242 213 242 206 L242 170 Z"
          fill="url(#cakeCream)"
          stroke="url(#cakeGold)"
          strokeWidth="1.4"
        />
        <ellipse cx="180" cy="170" rx="62" ry="9" fill="#ffffff" stroke="url(#cakeGold)" strokeWidth="1.2" />
        {/* Scalloped Piping & Gold Pearls */}
        <path
          d="M119 175 Q131 184 143 175 Q155 184 167 175 Q180 184 193 175 Q205 184 217 175 Q229 184 241 175"
          stroke="url(#cakeGold)"
          strokeWidth="1.5"
          fill="none"
        />
        {[130, 155, 180, 205, 230].map((cx) => (
          <circle key={cx} cx={cx} cy="203" r="2.2" fill="url(#cakeGold)" />
        ))}

        {/* Middle Tier */}
        <path
          d="M134 134 L134 166 C134 172 226 172 226 166 L226 134 Z"
          fill="url(#cakeCream)"
          stroke="url(#cakeGold)"
          strokeWidth="1.4"
        />
        <ellipse cx="180" cy="134" rx="46" ry="7.5" fill="#ffffff" stroke="url(#cakeGold)" strokeWidth="1.2" />
        <path
          d="M135 139 Q146 147 157 139 Q168 147 180 139 Q192 147 203 139 Q214 147 225 139"
          stroke="#e11d48"
          strokeOpacity="0.6"
          strokeWidth="1.4"
          fill="none"
        />

        {/* Top Tier */}
        <path
          d="M150 102 L150 130 C150 135 210 135 210 130 L210 102 Z"
          fill="url(#cakeCream)"
          stroke="url(#cakeGold)"
          strokeWidth="1.4"
        />
        <ellipse cx="180" cy="102" rx="30" ry="5.5" fill="#ffffff" stroke="url(#cakeGold)" strokeWidth="1.2" />

        {/* Floral Crimson Roses Accent on Cake Tiers */}
        <g transform="translate(132, 166)">
          <circle cx="0" cy="0" r="6" fill="url(#cakeRose)" />
          <circle cx="-1.5" cy="-1.5" r="2.5" fill="#fda4af" opacity="0.7" />
          <path d="M5 2 Q12 0 10 6 Q5 6 5 2 Z" fill="#15803d" opacity="0.75" />
        </g>
        <g transform="translate(222, 198)">
          <circle cx="0" cy="0" r="6.5" fill="url(#cakeRose)" />
          <circle cx="-1.5" cy="-1.5" r="2.5" fill="#fda4af" opacity="0.7" />
          <path d="M-6 2 Q-13 0 -11 6 Q-6 6 -6 2 Z" fill="#15803d" opacity="0.75" />
        </g>

        {/* Golden "25" Crest Topper */}
        <line x1="180" y1="86" x2="180" y2="100" stroke="url(#cakeGold)" strokeWidth="2" />
        <circle cx="180" cy="70" r="17" fill="#fffdf7" stroke="url(#cakeGold)" strokeWidth="1.8" />
        <circle cx="180" cy="70" r="13.5" fill="none" stroke="url(#cakeGold)" strokeWidth="0.8" strokeDasharray="2 2" />
        <text
          x="180"
          y="75"
          textAnchor="middle"
          fill="url(#cakeGold)"
          fontSize="14"
          fontWeight="bold"
          fontFamily="Cinzel, Cormorant Garamond, serif"
        >
          25
        </text>

        {/* Flickering Candles */}
        {[162, 198].map((cx, idx) => (
          <g key={cx}>
            <rect x={cx - 1.5} y="88" width="3" height="12" rx="1" fill="#fde68a" stroke="#d97706" strokeWidth="0.7" />
            <motion.path
              d={`M${cx} 87 C${cx - 3.5} 82 ${cx - 2.5} 77 ${cx} 74 C${cx + 2.5} 77 ${cx + 3.5} 82 ${cx} 87 Z`}
              fill="#f59e0b"
              filter="url(#warmGlow)"
              animate={{ scale: [1, 1.22, 0.94, 1], y: [0, -1.5, 0] }}
              transition={{ repeat: Infinity, duration: 0.7 + idx * 0.15, ease: 'easeInOut' }}
            />
          </g>
        ))}

        {/* Animated Pearl & Gold Cake Knife Gently Slicing */}
        <motion.g
          animate={{ y: [0, 8, 0], rotate: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
          style={{ transformOrigin: '245px 128px' }}
        >
          {/* Blade */}
          <path
            d="M214 142 L254 114 L257 119 L219 147 C216 149 212 145 214 142 Z"
            fill="url(#bladeSilver)"
            stroke="#cbd5e1"
            strokeWidth="0.8"
          />
          {/* Gold Bolster & Pearl Handle */}
          <rect x="252" y="111" width="6" height="8" rx="1" transform="rotate(-35 255 115)" fill="url(#cakeGold)" />
          <path
            d="M258 111 L282 94 C285 92 288 96 285 99 L261 116 Z"
            fill="#fffdf7"
            stroke="url(#cakeGold)"
            strokeWidth="1.2"
          />
        </motion.g>

        {/* Rising Golden Sparkles */}
        {[
          { cx: 122, cy: 112, delay: 0 },
          { cx: 238, cy: 96, delay: 0.6 },
          { cx: 146, cy: 76, delay: 1.1 },
          { cx: 215, cy: 68, delay: 1.6 },
        ].map((sp, i) => (
          <motion.g
            key={i}
            animate={{ scale: [0.4, 1.2, 0.4], opacity: [0.25, 1, 0.25], y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, delay: sp.delay, ease: 'easeInOut' }}
            style={{ transformOrigin: `${sp.cx}px ${sp.cy}px` }}
          >
            <path
              d={`M${sp.cx} ${sp.cy - 5} L${sp.cx + 1.4} ${sp.cy - 1.4} L${sp.cx + 5} ${sp.cy} L${sp.cx + 1.4} ${sp.cy + 1.4} L${sp.cx} ${sp.cy + 5} L${sp.cx - 1.4} ${sp.cy + 1.4} L${sp.cx - 5} ${sp.cy} L${sp.cx - 1.4} ${sp.cy - 1.4} Z`}
              fill="#f59e0b"
            />
          </motion.g>
        ))}
      </svg>
    </div>
  );
};

export default CakeCuttingAnimation;
