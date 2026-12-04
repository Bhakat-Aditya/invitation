import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { soundPlayer } from '../utils/audio';

// Dynamic Circular Swirling Petals & Golden Embers
const CircularVortexEffects = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const unsub = soundPlayer.subscribe(({ isPlaying }) => {
      setIsPlaying(isPlaying);
    });
    return () => unsub();
  }, []);

  // 12 circular orbiting particles with distinct radii, speeds, and angular delays
  const orbitingElements = [
    { id: 1, radius: 180, speed: 18, delay: 0, symbol: '🌸', size: 'text-xl' },
    { id: 2, radius: 240, speed: 24, delay: 2, symbol: '✨', size: 'text-lg' },
    { id: 3, radius: 310, speed: 28, delay: 4, symbol: '🌼', size: 'text-2xl' },
    { id: 4, radius: 380, speed: 32, delay: 1, symbol: '🪔', size: 'text-base' },
    { id: 5, radius: 440, speed: 36, delay: 3, symbol: '🌸', size: 'text-xl' },
    { id: 6, radius: 200, speed: 20, delay: 5, symbol: '✨', size: 'text-sm' },
    { id: 7, radius: 270, speed: 26, delay: 2.5, symbol: '🌼', size: 'text-xl' },
    { id: 8, radius: 350, speed: 30, delay: 4.5, symbol: '🌸', size: 'text-2xl' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {/* Central Swirling Circular Vortex of Petals */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] select-none">
        {orbitingElements.map((el) => (
          <motion.div
            key={el.id}
            animate={{ rotate: 360 }}
            transition={{
              duration: el.speed,
              repeat: Infinity,
              ease: 'linear',
              delay: el.delay,
            }}
            className="absolute inset-0 flex items-start justify-center"
            style={{
              paddingTop: `${Math.max(20, 400 - el.radius)}px`,
            }}
          >
            <motion.span
              animate={{ rotate: -360, scale: [1, 1.25, 1], opacity: [0.6, 0.95, 0.6] }}
              transition={{
                rotate: { duration: el.speed, repeat: Infinity, ease: 'linear' },
                scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
              }}
              className={`${el.size} filter drop-shadow-[0_0_12px_rgba(212,175,55,0.7)] block`}
            >
              {el.symbol}
            </motion.span>
          </motion.div>
        ))}
      </div>

      {/* Floating Gentle Petals from Top */}
      {[
        { id: 'f1', left: '8%', delay: 0, duration: 13, symbol: '🌸' },
        { id: 'f2', left: '22%', delay: 3, duration: 16, symbol: '🌼' },
        { id: 'f3', left: '44%', delay: 1, duration: 12, symbol: '✨' },
        { id: 'f4', left: '68%', delay: 4, duration: 15, symbol: '🌸' },
        { id: 'f5', left: '86%', delay: 2, duration: 14, symbol: '🌼' },
      ].map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -60, x: 0, opacity: 0 }}
          animate={{
            y: ['0vh', '105vh'],
            x: [0, 20, -20, 20, 0],
            rotate: [0, 180, 360],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
          style={{ left: p.left, position: 'absolute' }}
          className="select-none text-xl filter drop-shadow-[0_2px_8px_rgba(212,175,55,0.4)]"
        >
          {p.symbol}
        </motion.div>
      ))}

      {/* Floating Royal Audio Controller */}
      <div className="fixed bottom-6 right-6 z-50 pointer-events-auto">
        <button
          onClick={() => soundPlayer.togglePlay()}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#4a0413] to-[#26020b] border-2 border-[#d4af37] text-[#fef08a] shadow-[0_8px_25px_rgba(0,0,0,0.8)] cursor-pointer hover:scale-105 transition-transform"
          aria-label="Toggle party music"
        >
          {isPlaying ? (
            <>
              <Volume2 className="w-4 h-4 text-[#d4af37] animate-pulse" />
              <span className="font-serif text-xs tracking-wider">Celebration Music</span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 text-[#d4af37]" />
              <span className="font-serif text-xs tracking-wider">Play Song 🎵</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CircularVortexEffects;
