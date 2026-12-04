// Audio controller for /song.mp3 with default autoplay and reliable mute/unmute toggle

class RomanticAmbientPlayer {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.userMuted = false;
    this.listeners = new Set();
    this.unlockAttached = false;
    this.cleanupUnlock = null;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener({ isPlaying: this.isPlaying, isMuted: this.isMuted });
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((fn) =>
      fn({ isPlaying: this.isPlaying, isMuted: this.isMuted })
    );
  }

  initAudio() {
    if (this.audio) return;

    this.audio = new Audio('/song.mp3');
    this.audio.loop = true;
    this.audio.volume = 0.55;
    this.audio.preload = 'auto';

    this.audio.addEventListener('play', () => {
      this.isPlaying = true;
      this.notify();
    });

    this.audio.addEventListener('pause', () => {
      this.isPlaying = false;
      this.notify();
    });
  }

  removeUnlockListeners() {
    if (this.cleanupUnlock) {
      this.cleanupUnlock();
      this.cleanupUnlock = null;
    }
    this.unlockAttached = false;
  }

  attachUnlockListeners() {
    if (this.unlockAttached || this.userMuted || typeof window === 'undefined') return;
    this.unlockAttached = true;

    const unlock = async (e) => {
      // Never intercept clicks/taps meant for the mute/unmute button itself
      if (e?.target?.closest?.('[data-audio-toggle="true"]')) {
        return;
      }

      if (this.userMuted || this.isMuted) {
        this.removeUnlockListeners();
        return;
      }

      this.initAudio();
      this.audio.muted = false;
      try {
        await this.audio.play();
        this.isPlaying = true;
        this.removeUnlockListeners();
        this.notify();
      } catch {
        // Ignore if this particular event wasn't treated as a user activation
      }
    };

    const cleanup = () => {
      window.removeEventListener('pointerdown', unlock, true);
      window.removeEventListener('touchstart', unlock, true);
      window.removeEventListener('keydown', unlock, true);
      window.removeEventListener('click', unlock, true);
    };

    this.cleanupUnlock = cleanup;

    window.addEventListener('pointerdown', unlock, { passive: true, capture: true });
    window.addEventListener('touchstart', unlock, { passive: true, capture: true });
    window.addEventListener('keydown', unlock, { passive: true, capture: true });
    window.addEventListener('click', unlock, { passive: true, capture: true });
  }

  async startDefault() {
    this.initAudio();
    if (this.userMuted || this.isMuted || this.isPlaying) return;

    this.audio.muted = false;
    try {
      await this.audio.play();
      this.isPlaying = true;
      this.removeUnlockListeners();
      this.notify();
    } catch {
      // Browser blocked autoplay before user gesture; start automatically on first interaction
      this.attachUnlockListeners();
    }
  }

  async toggleMute() {
    this.initAudio();

    const nextMuted = !this.isMuted;
    this.isMuted = nextMuted;
    this.userMuted = nextMuted;

    if (nextMuted) {
      this.removeUnlockListeners();
      this.audio.muted = true;
      this.audio.pause();
      this.isPlaying = false;
      this.notify();
      return;
    }

    // Unmuting: start or resume playback immediately
    this.audio.muted = false;
    try {
      await this.audio.play();
      this.isPlaying = true;
      this.removeUnlockListeners();
    } catch {
      this.attachUnlockListeners();
    }
    this.notify();
  }

  togglePlay() {
    return this.toggleMute();
  }
}

export const soundPlayer = new RomanticAmbientPlayer();
