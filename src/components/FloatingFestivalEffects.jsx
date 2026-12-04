import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundPlayer } from '../utils/audio';

// Minimal icon-only mute/unmute controller (no text)
const FloatingFestivalEffects = () => {
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const unsub = soundPlayer.subscribe(({ isMuted }) => {
      setIsMuted(isMuted);
    });
    soundPlayer.startDefault();
    return () => unsub();
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-auto">
      <button
        type="button"
        data-audio-toggle="true"
        onClick={() => soundPlayer.toggleMute()}
        className="w-11 h-11 rounded-full bg-white/95 text-amber-700 shadow-lg shadow-stone-900/10 hover:shadow-xl hover:scale-105 transition-all cursor-pointer backdrop-blur-md flex items-center justify-center"
        aria-label={isMuted ? 'Unmute' : 'Mute'}
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-stone-500" />
        ) : (
          <Volume2 className="w-5 h-5 text-amber-600" />
        )}
      </button>
    </div>
  );
};

export default FloatingFestivalEffects;
