/**
 * Nesiify Birthday Universe — Audio System
 * Uses the Web Audio API for 100% self-contained, offline-capable sound effects
 * and ambient musical atmosphere, with fallback to external audio tracks when provided.
 */

class SoundController {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isMuted = false;
    this.ambientPlaying = false;
    this.ambientInterval = null;
    this.externalAudio = null;
    this.analyser = null;
    this.dataArray = null;

    // Load user mute preference if saved
    const savedMute = sessionStorage.getItem("nesiify_muted");
    if (savedMute !== null) {
      this.isMuted = savedMute === "true";
    }
  }

  init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.45, this.ctx.currentTime);

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    } catch (e) {
      console.warn("Web Audio API not supported", e);
    }
  }

  ensureContext() {
    if (!this.ctx) this.init();
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.ensureContext();
    this.isMuted = !this.isMuted;
    sessionStorage.setItem("nesiify_muted", this.isMuted.toString());

    if (this.masterGain && this.ctx) {
      const targetGain = this.isMuted ? 0 : 0.45;
      this.masterGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.05);
    }

    if (this.externalAudio) {
      this.externalAudio.muted = this.isMuted;
    }

    // Trigger custom event for UI updates
    window.dispatchEvent(new CustomEvent("sound:mute-toggled", { detail: { isMuted: this.isMuted } }));
    return this.isMuted;
  }

  // Pentatonic bell chime for button taps
  playChime(pitch = 523.25) {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(pitch, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.3, this.ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.8);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.85);
  }

  // Heavenly unlock chord for password reveal
  playUnlock() {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    // Major 7th ascending arpeggio: C5, E5, G5, B5, D6
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playChime(freq);
      }, idx * 110);
    });
  }

  // Gentle soft buzzer for wrong password
  playBuzz() {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(140, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(110, this.ctx.currentTime + 0.25);

    gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.28);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }

  // Smooth cinematic whoosh for scene/card transitions
  playWhoosh() {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const bufferSize = this.ctx.sampleRate * 0.35;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(200, this.ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.15);
      filter.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.35);
      filter.Q.value = 3.0;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.15, this.ctx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      whiteNoise.start();
      whiteNoise.stop(this.ctx.currentTime + 0.36);
    } catch (e) {
      // Fallback simple tone if buffer fails
      this.playChime(350);
    }
  }

  // Realistic candle breath / blow sound
  playBlow() {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const bufferSize = this.ctx.sampleRate * 0.7;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(450, this.ctx.currentTime);
      filter.frequency.linearRampToValueAtTime(250, this.ctx.currentTime + 0.7);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.25, this.ctx.currentTime + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.7);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      noise.start();
      noise.stop(this.ctx.currentTime + 0.72);
    } catch (e) {
      console.warn(e);
    }
  }

  // Sparkle harp flourish for celebratory moments (cake blow & quiz win)
  playSparkle() {
    if (this.isMuted) return;
    this.ensureContext();
    const sparkles = [784, 880, 1046, 1174, 1318, 1568, 1760];
    sparkles.forEach((freq, i) => {
      setTimeout(() => {
        this.playChime(freq);
      }, i * 65);
    });
  }

  // Grand gift box pop fanfare
  playGiftBurst() {
    if (this.isMuted) return;
    this.ensureContext();
    const chord = [392, 587, 784, 987, 1174];
    chord.forEach((freq) => {
      this.playChime(freq);
    });
    setTimeout(() => {
      this.playSparkle();
    }, 250);
  }

  // Romantic ambient piano / music synth loop
  startAmbientMusic() {
    if (this.ambientPlaying) return;
    this.ensureContext();
    this.ambientPlaying = true;

    // Romantic chord progression in D major (Dmaj9 - F#m7 - Gmaj7 - A6)
    const chords = [
      [293.66, 369.99, 440.00, 554.37], // Dmaj9
      [369.99, 440.00, 554.37, 659.25], // F#m7
      [392.00, 493.88, 587.33, 739.99], // Gmaj7
      [440.00, 554.37, 659.25, 880.00]  // A6
    ];

    let chordIdx = 0;
    let step = 0;

    const playAmbientStep = () => {
      if (!this.ambientPlaying) return;
      if (!this.isMuted && this.ctx) {
        const currentChord = chords[chordIdx];
        const freq = currentChord[step % currentChord.length];
        
        // Gentle bell tone
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        gain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.07, this.ctx.currentTime + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.8);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start();
        osc.stop(this.ctx.currentTime + 1.85);
      }

      step++;
      if (step >= 4) {
        step = 0;
        chordIdx = (chordIdx + 1) % chords.length;
      }
    };

    // Trigger notes softly every 750ms
    playAmbientStep();
    this.ambientInterval = setInterval(playAmbientStep, 750);
    window.dispatchEvent(new CustomEvent("sound:music-state", { detail: { playing: true } }));
  }

  stopAmbientMusic() {
    if (!this.ambientPlaying) return;
    this.ambientPlaying = false;
    if (this.ambientInterval) {
      clearInterval(this.ambientInterval);
      this.ambientInterval = null;
    }
    window.dispatchEvent(new CustomEvent("sound:music-state", { detail: { playing: false } }));
  }

  toggleMusicPlayback(audioUrl = null) {
    if (audioUrl) {
      if (!this.externalAudio) {
        this.externalAudio = new Audio(audioUrl);
        this.externalAudio.loop = true;
      }
      if (this.externalAudio.paused) {
        this.externalAudio.play();
        return true;
      } else {
        this.externalAudio.pause();
        return false;
      }
    }

    if (this.ambientPlaying) {
      this.stopAmbientMusic();
      return false;
    } else {
      this.startAmbientMusic();
      return true;
    }
  }

  getFrequencyData() {
    if (!this.analyser || !this.dataArray) {
      return [30, 50, 80, 60, 90, 70, 40, 20];
    }
    this.analyser.getByteFrequencyData(this.dataArray);
    return Array.from(this.dataArray.slice(0, 8));
  }
}

export const sound = new SoundController();
