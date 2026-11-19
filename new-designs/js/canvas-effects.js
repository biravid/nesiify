/**
 * Nesiify Birthday Universe — Canvas Atmospheric Effects & Particles
 * Handles dynamic stardust, ambient particle glow, celebratory confetti & floating balloons.
 */

export class AtmosphericCanvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");
    this.particles = [];
    this.maxParticles = 65;
    this.animationFrameId = null;
    this.themeColor = "#E8C98A";
    this.secondaryColor = "#F3A6B8";
    this.mouseX = 0;
    this.mouseY = 0;

    this.resize();
    this.initParticles();
    this.bindEvents();
    this.animate();
  }

  resize() {
    if (!this.canvas) return;
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  initParticles() {
    this.particles = [];
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size: Math.random() * 2.2 + 0.6,
        baseAlpha: Math.random() * 0.6 + 0.2,
        alpha: Math.random() * 0.6 + 0.2,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: -Math.random() * 0.45 - 0.1, // gently drifting upward
        twinkleSpeed: Math.random() * 0.025 + 0.008,
        twinkleAngle: Math.random() * Math.PI * 2,
        useSecondary: Math.random() > 0.65
      });
    }
  }

  setThemeColors(primary, secondary) {
    this.themeColor = primary;
    this.secondaryColor = secondary;
  }

  bindEvents() {
    window.addEventListener("resize", () => {
      this.resize();
      this.initParticles();
    });

    window.addEventListener("mousemove", (e) => {
      this.mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
      this.mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
    });

    // Touch support for gentle tilt
    window.addEventListener("touchmove", (e) => {
      if (e.touches.length > 0) {
        this.mouseX = (e.touches[0].clientX / window.innerWidth - 0.5) * 15;
        this.mouseY = (e.touches[0].clientY / window.innerHeight - 0.5) * 15;
      }
    }, { passive: true });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      p.x += p.speedX;
      p.y += p.speedY;
      p.twinkleAngle += p.twinkleSpeed;
      p.alpha = p.baseAlpha + Math.sin(p.twinkleAngle) * 0.25;
      p.alpha = Math.max(0.05, Math.min(0.9, p.alpha));

      // Wrap around bounds
      if (p.y < -10) {
        p.y = this.height + 10;
        p.x = Math.random() * this.width;
      }
      if (p.x < -10) p.x = this.width + 10;
      if (p.x > this.width + 10) p.x = -10;

      const drawX = p.x + this.mouseX * 0.3;
      const drawY = p.y + this.mouseY * 0.3;

      // Glow effect for larger stars
      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);

      const color = p.useSecondary ? this.secondaryColor : this.themeColor;
      this.ctx.fillStyle = color;
      this.ctx.globalAlpha = p.alpha;
      this.ctx.shadowBlur = p.size > 1.8 ? 8 : 4;
      this.ctx.shadowColor = color;
      this.ctx.fill();
      this.ctx.restore();
    }

    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }
}

// Confetti & Celebration Helpers
export const Celebration = {
  fireGoldenCelebration() {
    if (typeof confetti === "function") {
      // Golden & Rose luxury palette
      const colors = ["#E8C98A", "#F3A6B8", "#FFFFFF", "#D4AF37", "#FCE7F3"];

      // Multi-stage fireworks burst
      const count = 200;
      const defaults = {
        origin: { y: 0.7 },
        colors: colors,
        disableForReducedMotion: true
      };

      function fire(particleRatio, opts) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio)
        });
      }

      fire(0.25, {
        spread: 26,
        startVelocity: 55
      });
      fire(0.2, {
        spread: 60
      });
      fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8
      });
      fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2
      });
      fire(0.1, {
        spread: 120,
        startVelocity: 45
      });
    }
  },

  fireSideCannons() {
    if (typeof confetti === "function") {
      const colors = ["#E8C98A", "#F3A6B8", "#FFFFFF"];
      const end = Date.now() + 2500;

      (function frame() {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.8 },
          colors: colors
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.8 },
          colors: colors
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
    }
  },

  spawnFloatingBalloons(containerElement) {
    if (!containerElement) return;
    const balloonColors = [
      "linear-gradient(135deg, #F3A6B8 0%, #BE185D 100%)",
      "linear-gradient(135deg, #FDE68A 0%, #D97706 100%)",
      "linear-gradient(135deg, #E8C98A 0%, #B45309 100%)",
      "linear-gradient(135deg, #E0E7FF 0%, #4338CA 100%)",
      "linear-gradient(135deg, #DDD6FE 0%, #7C3AED 100%)"
    ];

    for (let i = 0; i < 7; i++) {
      const balloon = document.createElement("div");
      balloon.className = "floating-balloon";
      const size = 36 + Math.random() * 24;
      const left = 8 + Math.random() * 84;
      const delay = Math.random() * 0.8;
      const duration = 4.5 + Math.random() * 2;
      const color = balloonColors[i % balloonColors.length];

      balloon.style.cssText = `
        position: absolute;
        bottom: -80px;
        left: ${left}%;
        width: ${size}px;
        height: ${size * 1.25}px;
        border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
        background: ${color};
        box-shadow: inset -4px -4px 10px rgba(0,0,0,0.35), 0 8px 24px rgba(0,0,0,0.4);
        z-index: 40;
        pointer-events: none;
        animation: floatUpBalloon ${duration}s cubic-bezier(0.25, 1, 0.5, 1) ${delay}s forwards;
      `;

      // Balloon string
      const string = document.createElement("div");
      string.style.cssText = `
        position: absolute;
        bottom: -28px;
        left: 50%;
        width: 1px;
        height: 28px;
        background: rgba(255,255,255,0.45);
        transform: translateX(-50%);
      `;
      balloon.appendChild(string);
      containerElement.appendChild(balloon);

      setTimeout(() => {
        balloon.remove();
      }, (duration + delay + 0.5) * 1000);
    }
  }
};
