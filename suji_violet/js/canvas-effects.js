/**
 * High-Performance Visual Canvas Engine
 * Manages:
 * - Ambient twinkling stars & floating magical dust
 * - Burst particle explosions (Gift box opening)
 * - Confetti physics engine (Cake celebration & finale)
 * - Fireworks display engine (Grand Finale)
 */

class BirthdayCanvasEffects {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.stars = [];
    this.dustParticles = [];
    this.burstParticles = [];
    this.confettiPieces = [];
    this.fireworks = [];
    this.fireworkSparks = [];

    this.isRunning = false;
    this.enableFireworks = false;
    this.fireworkTimer = null;
    this.lastTime = 0;

    this.colors = {
      primary: '#7C3AED',
      deepViolet: '#240B45',
      lavender: '#C4B5FD',
      lightPurple: '#E9D5FF',
      gold: '#F5D78E',
      white: '#FFFFFF',
      brightPurple: '#A855F7'
    };

    this.confettiPalette = [
      '#7C3AED', '#C4B5FD', '#E9D5FF', '#F5D78E', '#FFFFFF', '#A855F7', '#D8B4FE', '#FDE047'
    ];
  }

  setThemePalette(themeId, palette) {
    if (!palette) return;
    this.colors = {
      primary: palette.primary || this.colors.primary,
      deepViolet: palette.deepSurface || this.colors.deepViolet,
      lavender: palette.secondary || this.colors.lavender,
      lightPurple: palette.lightSurface || this.colors.lightPurple,
      gold: palette.accent || this.colors.gold,
      white: palette.white || '#FFFFFF',
      brightPurple: palette.primary || this.colors.brightPurple
    };

    if (Array.isArray(palette.confettiPalette)) {
      this.confettiPalette = palette.confettiPalette;
    }

    // Smoothly re-color ambient stars and dust particles to the new theme
    this.initStars(this.stars.length || 100);
    this.initDust(this.dustParticles.length || 35);
  }

  init(canvasElement) {
    this.canvas = canvasElement;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    // Generate initial ambient stars and dust
    this.initStars(100);
    this.initDust(35);

    this.start();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    if (!this.canvas) return;

    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    this.ctx.scale(this.dpr, this.dpr);
  }

  initStars(count) {
    this.stars = [];
    for (let i = 0; i < count; i++) {
      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        color: Math.random() > 0.4 ? this.colors.lavender : (Math.random() > 0.5 ? this.colors.gold : this.colors.white)
      });
    }
  }

  initDust(count) {
    this.dustParticles = [];
    for (let i = 0; i < count; i++) {
      this.dustParticles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 2.5 + 1.2,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(Math.random() * 0.5 + 0.2), // gentle upward float
        alpha: Math.random() * 0.6 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        color: Math.random() > 0.3 ? this.colors.lavender : this.colors.gold
      });
    }
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTime = performance.now();
    this.loop();
  }

  stop() {
    this.isRunning = false;
  }

  loop(currentTime = 0) {
    if (!this.isRunning) return;

    const dt = Math.min((currentTime - this.lastTime) / 1000, 0.1);
    this.lastTime = currentTime;

    this.ctx.clearRect(0, 0, this.width, this.height);

    // 1. Draw & update stars
    this.drawStars();

    // 2. Draw & update ambient floating dust
    this.drawDust();

    // 3. Draw & update burst particles
    this.drawBurstParticles(dt);

    // 4. Draw & update confetti
    this.drawConfetti(dt);

    // 5. Draw & update fireworks
    if (this.enableFireworks || this.fireworks.length > 0 || this.fireworkSparks.length > 0) {
      this.drawFireworks(dt);
    }

    requestAnimationFrame((t) => this.loop(t));
  }

  drawStars() {
    for (let star of this.stars) {
      star.alpha += star.twinkleSpeed;
      if (star.alpha > 0.95 || star.alpha < 0.2) {
        star.twinkleSpeed = -star.twinkleSpeed;
      }

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = star.color;
      this.ctx.globalAlpha = Math.max(0.1, Math.min(1, star.alpha));
      this.ctx.shadowBlur = star.radius * 3;
      this.ctx.shadowColor = star.color;
      this.ctx.fill();
      this.ctx.restore();
    }
  }

  drawDust() {
    for (let dust of this.dustParticles) {
      dust.x += dust.vx;
      dust.y += dust.vy;

      // Wrap around edges
      if (dust.y < -10) dust.y = this.height + 10;
      if (dust.x < -10) dust.x = this.width + 10;
      if (dust.x > this.width + 10) dust.x = -10;

      dust.alpha += dust.pulseSpeed;
      if (dust.alpha > 0.8 || dust.alpha < 0.2) {
        dust.pulseSpeed = -dust.pulseSpeed;
      }

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(dust.x, dust.y, dust.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = dust.color;
      this.ctx.globalAlpha = Math.max(0.1, Math.min(1, dust.alpha));
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = dust.color;
      this.ctx.fill();
      this.ctx.restore();
    }
  }

  // --- BURST PARTICLES (Screen 1 Box Opening) ---
  createBoxBurst(originX, originY) {
    const count = 90;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      this.burstParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3, // upward bias
        radius: Math.random() * 3 + 1.5,
        color: Math.random() > 0.4 ? this.colors.gold : (Math.random() > 0.5 ? this.colors.lavender : this.colors.white),
        life: 1.0,
        decay: Math.random() * 0.02 + 0.015,
        gravity: 0.18
      });
    }
  }

  drawBurstParticles(dt) {
    for (let i = this.burstParticles.length - 1; i >= 0; i--) {
      const p = this.burstParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.98;
      p.life -= p.decay;

      if (p.life <= 0) {
        this.burstParticles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius * p.life, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.life;
      this.ctx.shadowBlur = 12;
      this.ctx.shadowColor = p.color;
      this.ctx.fill();
      this.ctx.restore();
    }
  }

  // --- CONFETTI CANNON (Screen 3 & Screen 5) ---
  launchConfetti(intensity = 120) {
    const centerX = this.width / 2;
    const centerY = this.height * 0.45;

    for (let i = 0; i < intensity; i++) {
      const angle = (Math.PI * 2 * i) / intensity + (Math.random() - 0.5) * 0.4;
      const speed = Math.random() * 14 + 6;
      const color = this.confettiPalette[Math.floor(Math.random() * this.confettiPalette.length)];

      this.confettiPieces.push({
        x: centerX + (Math.random() - 0.5) * 100,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 6,
        size: Math.random() * 8 + 6,
        tilt: Math.random() * 10,
        tiltAngle: 0,
        tiltAngleIncrement: Math.random() * 0.08 + 0.04,
        color: color,
        life: 1.0,
        decay: Math.random() * 0.008 + 0.004,
        gravity: 0.22,
        drag: 0.96,
        shape: Math.random() > 0.3 ? 'rect' : 'circle'
      });
    }
  }

  drawConfetti(dt) {
    for (let i = this.confettiPieces.length - 1; i >= 0; i--) {
      const c = this.confettiPieces[i];
      c.x += c.vx;
      c.y += c.vy;
      c.vy += c.gravity;
      c.vx *= c.drag;
      c.tiltAngle += c.tiltAngleIncrement;
      c.tilt = Math.sin(c.tiltAngle) * 12;
      c.life -= c.decay;

      if (c.y > this.height + 20 || c.life <= 0) {
        this.confettiPieces.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.fillStyle = c.color;
      this.ctx.globalAlpha = Math.max(0, c.life);
      this.ctx.translate(c.x, c.y);

      if (c.shape === 'rect') {
        this.ctx.fillRect(-c.size / 2, -c.size / 2 + c.tilt, c.size, c.size * 0.6);
      } else {
        this.ctx.beginPath();
        this.ctx.arc(0, c.tilt, c.size / 2, 0, Math.PI * 2);
        this.ctx.fill();
      }

      this.ctx.restore();
    }
  }

  // --- FIREWORKS DISPLAY (Screen 5) ---
  startFireworks() {
    this.enableFireworks = true;
    if (this.fireworkTimer) clearInterval(this.fireworkTimer);

    // Initial immediate burst
    this.launchFirework();
    setTimeout(() => this.launchFirework(), 400);

    // Ongoing launch cycle
    this.fireworkTimer = setInterval(() => {
      if (!this.enableFireworks) return;
      this.launchFirework();
      if (Math.random() > 0.4) {
        setTimeout(() => this.launchFirework(), 250);
      }
    }, 1100);
  }

  stopFireworks() {
    this.enableFireworks = false;
    if (this.fireworkTimer) {
      clearInterval(this.fireworkTimer);
      this.fireworkTimer = null;
    }
  }

  launchFirework() {
    const startX = this.width * 0.15 + Math.random() * (this.width * 0.7);
    const targetX = startX + (Math.random() - 0.5) * 120;
    const targetY = this.height * 0.12 + Math.random() * (this.height * 0.35);

    const speed = 13 + Math.random() * 3;
    const dx = targetX - startX;
    const dy = targetY - this.height;
    const dist = Math.hypot(dx, dy);

    this.fireworks.push({
      x: startX,
      y: this.height,
      targetX: targetX,
      targetY: targetY,
      vx: (dx / dist) * speed,
      vy: (dy / dist) * speed,
      color: this.confettiPalette[Math.floor(Math.random() * this.confettiPalette.length)],
      trail: [],
      maxTrail: 6
    });

    // Fire sound if audio available
    if (window.birthdayAudio) {
      window.birthdayAudio.playFirework();
    }
  }

  explodeFirework(x, y, baseColor) {
    const sparkCount = 65 + Math.floor(Math.random() * 35);
    const style = Math.random() > 0.4 ? 'ring' : 'willow';

    for (let i = 0; i < sparkCount; i++) {
      const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.2;
      const speed = Math.random() * 7 + 2;
      const color = Math.random() > 0.25 ? baseColor : this.colors.gold;

      this.fireworkSparks.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: style === 'willow' ? 0.08 : 0.05,
        friction: 0.95,
        color: color,
        life: 1.0,
        decay: Math.random() * 0.02 + 0.012,
        size: Math.random() * 2.5 + 1.2,
        twinkle: Math.random() > 0.5
      });
    }
  }

  drawFireworks(dt) {
    // 1. Updating ascending rockets
    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const f = this.fireworks[i];
      f.trail.push({ x: f.x, y: f.y });
      if (f.trail.length > f.maxTrail) f.trail.shift();

      f.x += f.vx;
      f.y += f.vy;

      // Draw rocket trail
      this.ctx.save();
      for (let t = 0; t < f.trail.length; t++) {
        const tr = f.trail[t];
        const alpha = (t + 1) / f.trail.length;
        this.ctx.beginPath();
        this.ctx.arc(tr.x, tr.y, 2, 0, Math.PI * 2);
        this.ctx.fillStyle = f.color;
        this.ctx.globalAlpha = alpha * 0.7;
        this.ctx.shadowBlur = 8;
        this.ctx.shadowColor = f.color;
        this.ctx.fill();
      }
      this.ctx.restore();

      // Check if reached apex or target
      if (f.y <= f.targetY || f.vy >= 0) {
        this.explodeFirework(f.x, f.y, f.color);
        this.fireworks.splice(i, 1);
      }
    }

    // 2. Updating burst sparks
    for (let i = this.fireworkSparks.length - 1; i >= 0; i--) {
      const s = this.fireworkSparks[i];
      s.vx *= s.friction;
      s.vy *= s.friction;
      s.vy += s.gravity;
      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.decay;

      if (s.life <= 0) {
        this.fireworkSparks.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(s.x, s.y, s.size * (s.twinkle ? (Math.random() * 0.5 + 0.7) : 1), 0, Math.PI * 2);
      this.ctx.fillStyle = s.color;
      this.ctx.globalAlpha = Math.max(0, s.life);
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = s.color;
      this.ctx.fill();
      this.ctx.restore();
    }
  }

  clearCelebrations() {
    this.stopFireworks();
    this.confettiPieces = [];
    this.burstParticles = [];
    this.fireworks = [];
    this.fireworkSparks = [];
  }
}

// Global instance
window.birthdayCanvas = new BirthdayCanvasEffects();
