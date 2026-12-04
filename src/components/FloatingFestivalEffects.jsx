import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundPlayer } from '../utils/audio';

// Minimal icon-only mute/unmute controller (no text)
const FloatingFestivalEffects = () => {
  const [audioState, setAudioState] = useState({
    isMuted: true,
    waitingForGesture: false,
  });

  useEffect(() => {
    const unsub = soundPlayer.subscribe(({ isMuted, waitingForGesture }) => {
      setAudioState({ isMuted, waitingForGesture });
    });
    soundPlayer.startDefault();
    return () => unsub();
  }, []);

  const { isMuted, waitingForGesture } = audioState;

  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-auto">
      <button
        type="button"
        data-audio-toggle="true"
        onClick={() => soundPlayer.toggleMute()}
        className={`relative w-11 h-11 rounded-full bg-white/95 text-amber-700 shadow-lg shadow-stone-900/10 hover:shadow-xl hover:scale-105 transition-all cursor-pointer backdrop-blur-md flex items-center justify-center ${
          waitingForGesture ? 'ring-2 ring-amber-400/70' : ''
        }`}
        aria-label={isMuted ? 'Play music' : 'Mute music'}
        title={isMuted ? 'Tap to play music' : 'Mute'}
      >
        {waitingForGesture && (
          <span className="absolute inset-0 rounded-full bg-amber-400/25 animate-ping pointer-events-none" />
        )}
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-stone-500 relative z-10" />
        ) : (
          <Volume2 className="w-5 h-5 text-amber-600 relative z-10" />
        )}
      </button>
    </div>
  );
};

export default FloatingFestivalEffects;
