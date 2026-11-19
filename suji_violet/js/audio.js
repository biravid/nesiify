/**
 * Audio Engine using Web Audio API
 * Provides procedural background music and rich sound effects
 * with zero external dependencies, zero latency, and 100% offline reliability.
 */

class BirthdayAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.isMuted = true; // Default OFF as requested
    this.isPlayingMusic = false;
    this.musicInterval = null;
    this.step = 0;
    this.bgAudioElement = null;
    this.birthdaySongElement = null;

    // Pentatonic scale frequencies for a magical, dreamy music-box feel (E Major / C# Minor)
    this.notes = [
      329.63, // E4
      415.30, // G#4
      493.88, // B4
      554.37, // C#5
      659.25, // E5
      830.61, // G#5
      987.77, // B5
      1108.73 // C#6
    ];

    // Lyrical, nostalgic 16-step arpeggio pattern
    this.melodyPattern = [
      { note: 0, chord: [0, 2, 4] },
      { note: 2 },
      { note: 4 },
      { note: 3 },
      { note: 1, chord: [1, 3, 5] },
      { note: 3 },
      { note: 5 },
      { note: 4 },
      { note: 2, chord: [2, 4, 6] },
      { note: 4 },
      { note: 6 },
      { note: 5 },
      { note: 3, chord: [0, 3, 5] },
      { note: 4 },
      { note: 5 },
      { note: 7 }
    ];
  }

  init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    this.ctx = new AudioContext();

    // Master Gain
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.8, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);

    // Music Gain
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
    this.musicGain.connect(this.masterGain);

    // SFX Gain
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.setValueAtTime(0.65, this.ctx.currentTime);
    this.sfxGain.connect(this.masterGain);
  }

  resumeContext() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  isMusicEnabled() {
    if (window.configManager) {
      const cfg = window.configManager.config;
      return window.configManager.isFeatureEnabled('backgroundMusic') &&
        (!cfg.music || cfg.music.enableBackgroundMusic !== false);
    }
    return true;
  }

  isSfxEnabled() {
    if (window.configManager) {
      const cfg = window.configManager.config;
      return window.configManager.isFeatureEnabled('soundEffects') &&
        (!cfg.music || cfg.music.enableSoundEffects !== false);
    }
    return true;
  }

  toggleMute() {
    this.resumeContext();
    this.isMuted = !this.isMuted;

    if (!this.masterGain) return this.isMuted;

    const now = this.ctx.currentTime;
    if (this.isMuted) {
      this.masterGain.gain.linearRampToValueAtTime(0, now + 0.3);
      this.stopMusic();
    } else {
      this.masterGain.gain.setValueAtTime(0, now);
      this.masterGain.gain.linearRampToValueAtTime(0.8, now + 0.5);
      if (this.isMusicEnabled()) {
        this.startMusic();
      }
      if (this.isSfxEnabled()) {
        this.playChime();
      }
    }

    return this.isMuted;
  }

  startMusic() {
    if (this.isMuted || this.isPlayingMusic || !this.isMusicEnabled()) return;
    this.isPlayingMusic = true;

    // Check for custom background MP3 in config
    const customBg = (window.configManager && window.configManager.config.music)
      ? (window.configManager.config.music.backgroundMusic || '').trim()
      : '';

    if (customBg) {
      try {
        if (!this.bgAudioElement) {
          this.bgAudioElement = new Audio(customBg);
          this.bgAudioElement.loop = true;
          this.bgAudioElement.volume = 0.5;
          this.bgAudioElement.onerror = () => {
            // Silently fall back to procedural music on error
            this.bgAudioElement = null;
            this.startProceduralMusic();
          };
        }
        const playPromise = this.bgAudioElement.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay blocked or file missing - fallback to procedural
            this.startProceduralMusic();
          });
        }
        return;
      } catch (e) {
        // Fall back to procedural
      }
    }

    this.startProceduralMusic();
  }

  startProceduralMusic() {
    if (!this.ctx || !this.isPlayingMusic) return;
    this.step = 0;
    const tempo = 135; // bpm
    const stepDuration = (60 / tempo) * 1000 * 0.75; // duration per step

    if (this.musicInterval) clearInterval(this.musicInterval);
    this.musicInterval = setInterval(() => {
      if (this.isMuted || !this.isPlayingMusic || !this.isMusicEnabled()) return;
      this.playMelodyStep();
    }, stepDuration);
  }

  stopMusic() {
    this.isPlayingMusic = false;
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    if (this.bgAudioElement) {
      try {
        this.bgAudioElement.pause();
        this.bgAudioElement.currentTime = 0;
      } catch (e) {}
    }
  }

  playMelodyStep() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;
    const item = this.melodyPattern[this.step % this.melodyPattern.length];

    // Play bass / harmony chord if defined for this beat
    if (item.chord) {
      item.chord.forEach((noteIdx, i) => {
        const freq = this.notes[noteIdx % this.notes.length] * 0.5; // lower octave
        this.triggerMusicTone(freq, now, 1.8, 0.12 / (i + 1), 'sine');
      });
    }

    // Play melody note
    const melFreq = this.notes[item.note % this.notes.length];
    this.triggerMusicTone(melFreq, now, 1.2, 0.2, 'triangle');

    this.step++;
  }

  triggerMusicTone(freq, time, duration, gainVal, type = 'sine') {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, time);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.exponentialRampToValueAtTime(gainVal, time + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(gain);
      gain.connect(this.musicGain);

      osc.start(time);
      osc.stop(time + duration);
    } catch (e) {
      // Ignore audio glitches safely
    }
  }

  // --- Sound Effects (SFX) ---

  playChime() {
    if (this.isMuted) return;
    this.resumeContext();
    const now = this.ctx.currentTime;
    const chord = [659.25, 830.61, 987.77, 1318.51]; // E5, G#5, B5, E6

    chord.forEach((freq, idx) => {
      const time = now + idx * 0.08;
      this.playSparkleTone(freq, time, 1.2, 0.18);
    });
  }

  playSparkleTone(freq, time, duration, gainVal) {
    if (!this.ctx || this.isMuted || !this.isSfxEnabled()) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      // Slight pitch vibrato
      osc.frequency.exponentialRampToValueAtTime(freq * 1.01, time + duration);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.exponentialRampToValueAtTime(gainVal, time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(time);
      osc.stop(time + duration);
    } catch (e) {}
  }

  playGiftOpen() {
    if (this.isMuted || !this.isSfxEnabled()) return;
    this.resumeContext();
    const now = this.ctx.currentTime;

    // Swoosh noise
    this.playNoiseSwoosh(now, 0.6);

    // Magical rising burst
    const notes = [440, 554, 659, 880, 1108, 1318, 1760];
    notes.forEach((freq, i) => {
      this.playSparkleTone(freq, now + i * 0.05, 0.8, 0.15);
    });
  }

  playCandleLight(index = 0) {
    if (this.isMuted || !this.isSfxEnabled()) return;
    this.resumeContext();
    const now = this.ctx.currentTime;

    // Ascending chime note for each candle (1 through 5)
    const pitches = [523.25, 659.25, 783.99, 987.77, 1318.51]; // C5, E5, G5, B5, E6
    const baseFreq = pitches[index % pitches.length];

    // Bell chime
    this.playSparkleTone(baseFreq, now, 1.0, 0.25);
    this.playSparkleTone(baseFreq * 2, now + 0.02, 0.6, 0.12);

    // Soft warm whoosh
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180 + index * 40, now);
      osc.frequency.exponentialRampToValueAtTime(400 + index * 50, now + 0.15);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch (e) {}
  }

  playConfetti() {
    if (this.isMuted || !this.isSfxEnabled()) return;
    this.resumeContext();
    const now = this.ctx.currentTime;

    // Party popper 'POP'
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(60, now + 0.12);

      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.15);
    } catch (e) {}

    // Glitter sprinkle sounds
    for (let i = 0; i < 8; i++) {
      const f = 1200 + Math.random() * 1400;
      this.playSparkleTone(f, now + 0.05 + i * 0.04, 0.3, 0.08);
    }
  }

  playEnvelopeOpen() {
    if (this.isMuted || !this.isSfxEnabled()) return;
    this.resumeContext();
    const now = this.ctx.currentTime;

    // Paper sliding swoosh
    this.playNoiseSwoosh(now, 0.5, 800, 300);

    // Warm harp flourish
    const flourish = [493.88, 659.25, 830.61, 987.77];
    flourish.forEach((f, idx) => {
      this.playSparkleTone(f, now + 0.1 + idx * 0.06, 0.9, 0.16);
    });
  }

  playTypewriterTick() {
    if (this.isMuted || !this.isSfxEnabled()) return;
    this.resumeContext();
    const now = this.ctx.currentTime;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400 + Math.random() * 300, now);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.03);
    } catch (e) {}
  }

  playFirework() {
    if (this.isMuted || !this.isSfxEnabled()) return;
    this.resumeContext();
    const now = this.ctx.currentTime;

    // Launch whistle / rise
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(900, now + 0.2);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.22);
    } catch (e) {}

    // Explosion BOOM + crackle
    setTimeout(() => {
      if (this.isMuted || !this.ctx) return;
      const t = this.ctx.currentTime;

      // Low boom
      try {
        const bassOsc = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        bassOsc.type = 'sine';
        bassOsc.frequency.setValueAtTime(120, t);
        bassOsc.frequency.exponentialRampToValueAtTime(35, t + 0.35);

        bassGain.gain.setValueAtTime(0.3, t);
        bassGain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);

        bassOsc.connect(bassGain);
        bassGain.connect(this.sfxGain);
        bassOsc.start(t);
        bassOsc.stop(t + 0.4);
      } catch (e) {}

      // Crackle
      for (let i = 0; i < 4; i++) {
        setTimeout(() => {
          this.playSparkleTone(1000 + Math.random() * 1500, this.ctx.currentTime, 0.2, 0.06);
        }, 50 + i * 45);
      }
    }, 200);
  }

  playBalloonPop() {
    if (this.isMuted || !this.isSfxEnabled()) return;
    this.resumeContext();
    const now = this.ctx.currentTime;

    // Pop sound
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(450, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.08);

      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.1);
    } catch (e) {}

    // Glitter sparkle
    for (let i = 0; i < 4; i++) {
      const f = 900 + Math.random() * 800;
      this.playSparkleTone(f, now + 0.03 + i * 0.03, 0.25, 0.08);
    }
  }

  playStarNodeConnect(index = 0) {
    if (this.isMuted || !this.isSfxEnabled()) return;
    this.resumeContext();
    const now = this.ctx.currentTime;

    // Celestial ascending pentatonic progression
    const freqs = [440, 493.88, 554.37, 659.25, 739.99, 830.61, 987.77, 1108.73, 1318.51];
    const f = freqs[index % freqs.length];

    this.playSparkleTone(f, now, 0.8, 0.2);
    this.playSparkleTone(f * 1.5, now + 0.04, 0.5, 0.1);
  }

  playScratchShimmer() {
    if (this.isMuted || !this.isSfxEnabled()) return;
    this.resumeContext();
    const now = this.ctx.currentTime;
    this.playSparkleTone(1200 + Math.random() * 600, now, 0.12, 0.04);
  }

  playOrbPulse() {
    if (this.isMuted || !this.isSfxEnabled()) return;
    this.resumeContext();
    const now = this.ctx.currentTime;

    // Warm deep resonance
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.5);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.25, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.6);
    } catch (e) {}

    // Dreamy upper chord flourish
    const chord = [554.37, 659.25, 830.61, 1108.73];
    chord.forEach((freq, idx) => {
      this.playSparkleTone(freq, now + 0.1 + idx * 0.08, 1.1, 0.16);
    });
  }

  playButtonClick() {
    if (this.isMuted || !this.isSfxEnabled()) return;
    this.resumeContext();
    const now = this.ctx.currentTime;
    this.playSparkleTone(880, now, 0.08, 0.1);
  }

  playNoiseSwoosh(time, duration = 0.5, startFreq = 1200, endFreq = 400) {
    if (!this.ctx || this.isMuted || !this.isSfxEnabled()) return;
    try {
      const bufferSize = this.ctx.sampleRate * duration;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(startFreq, time);
      filter.frequency.exponentialRampToValueAtTime(endFreq, time + duration);
      filter.Q.setValueAtTime(3, time);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.15, time + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);

      noise.start(time);
      noise.stop(time + duration);
    } catch (e) {}
  }
}

// Global instance
window.birthdayAudio = new BirthdayAudioEngine();

// Optional Autoplay handler on first user interaction (respecting browser autoplay policy)
if (typeof window !== 'undefined') {
  const handleFirstInteraction = () => {
    if (window.configManager && window.configManager.config.music && window.configManager.config.music.autoplay) {
      if (window.birthdayAudio && window.birthdayAudio.isMuted) {
        window.birthdayAudio.toggleMute();
        const soundBtn = document.getElementById('btn-toggle-sound');
        if (soundBtn) {
          soundBtn.classList.remove('muted');
          soundBtn.classList.add('playing');
        }
      }
    }
  };
  window.addEventListener('pointerdown', handleFirstInteraction, { once: true });
  window.addEventListener('keydown', handleFirstInteraction, { once: true });
}
