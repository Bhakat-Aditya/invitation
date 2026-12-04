// Audio controller for /song.mp3 with unmuted autoplay attempt,
// muted stream pre-warming, and instant single-tap unlock on deployed sites.

class RomanticAmbientPlayer {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.isMuted = true;
    this.userMuted = false;
    this.waitingForGesture = false;
    this.listeners = new Set();
    this.unlockAttached = false;
    this.cleanupUnlock = null;
  }

  getSnapshot() {
    return {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      waitingForGesture: this.waitingForGesture,
    };
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => this.listeners.delete(listener);
  }

  notify() {
    const snapshot = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snapshot));
  }

  syncPlaybackState() {
    const audible = Boolean(this.audio && !this.audio.paused && !this.audio.muted);
    this.isPlaying = audible;
    this.isMuted = !audible;
    if (audible) {
      this.waitingForGesture = false;
    }
    this.notify();
  }

  initAudio() {
    if (this.audio) return;

    this.audio = new Audio('/song.mp3');
    this.audio.loop = true;
    this.audio.volume = 0.55;
    this.audio.preload = 'auto';
    this.audio.setAttribute('playsinline', '');

    this.audio.addEventListener('play', () => this.syncPlaybackState());
    this.audio.addEventListener('pause', () => this.syncPlaybackState());
    this.audio.addEventListener('volumechange', () => this.syncPlaybackState());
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
      // Let the toggle button handle its own tap directly
      if (e?.target?.closest?.('[data-audio-toggle="true"]')) {
        return;
      }

      if (this.userMuted) {
        this.removeUnlockListeners();
        return;
      }

      this.initAudio();
      this.audio.muted = false;
      try {
        await this.audio.play();
        this.waitingForGesture = false;
        this.removeUnlockListeners();
        this.syncPlaybackState();
      } catch {
        // Keep listeners attached until a valid user activation gesture occurs
      }
    };

    const cleanup = () => {
      window.removeEventListener('touchend', unlock, true);
      window.removeEventListener('pointerup', unlock, true);
      window.removeEventListener('click', unlock, true);
      window.removeEventListener('keydown', unlock, true);
    };

    this.cleanupUnlock = cleanup;

    // touchend & click are the most reliable trusted user gestures on iOS/Android/Desktop
    window.addEventListener('touchend', unlock, { passive: true, capture: true });
    window.addEventListener('pointerup', unlock, { passive: true, capture: true });
    window.addEventListener('click', unlock, { passive: true, capture: true });
    window.addEventListener('keydown', unlock, { passive: true, capture: true });
  }

  async startDefault() {
    this.initAudio();
    if (this.userMuted || this.isPlaying) return;

    // 1. Try immediate unmuted autoplay first
    this.audio.muted = false;
    try {
      await this.audio.play();
      this.waitingForGesture = false;
      this.removeUnlockListeners();
      this.syncPlaybackState();
      return;
    } catch {
      // 2. Browser blocked unmuted autoplay: pre-warm muted stream so first tap unmutes instantly
      this.audio.muted = true;
      try {
        await this.audio.play();
      } catch {
        // Ignore if muted autoplay is also restricted
      }
      this.waitingForGesture = true;
      this.syncPlaybackState();
      this.attachUnlockListeners();
    }
  }

  async toggleMute() {
    this.initAudio();

    const currentlyAudible = !this.audio.paused && !this.audio.muted;

    if (currentlyAudible) {
      this.userMuted = true;
      this.waitingForGesture = false;
      this.removeUnlockListeners();
      this.audio.muted = true;
      this.audio.pause();
      this.syncPlaybackState();
      return;
    }

    // Not currently audible (either muted or blocked by browser): 1 tap starts/unmutes immediately
    this.userMuted = false;
    this.waitingForGesture = false;
    this.audio.muted = false;
    try {
      await this.audio.play();
      this.removeUnlockListeners();
    } catch {
      this.attachUnlockListeners();
    }
    this.syncPlaybackState();
  }

  togglePlay() {
    return this.toggleMute();
  }
}

export const soundPlayer = new RomanticAmbientPlayer();
