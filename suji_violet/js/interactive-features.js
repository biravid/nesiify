/**
 * A LITTLE BIRTHDAY MAGIC - Premium Interactive Experiences
 * 1. Choose Your Mystery Gift (3 styled 3D gift boxes)
 * 2. Connect the Stars (Interactive Constellation Puzzle)
 * 3. Floating Wish Balloons (5 pop-able wish balloons)
 * 4. Scratch to Reveal (Canvas scratch card with 60% threshold)
 * 5. Birthday Fortune Generator (Glowing crystal orb with 18+ blessings)
 */

class InteractiveBirthdayFeatures {
  constructor() {
    this.audio = window.birthdayAudio;
    this.canvas = window.birthdayCanvas;

    // Feature 1: Mystery Gifts
    this.mysteryMessages = [
      "May unexpected blessings, heartfelt joy, and exciting adventures meet you at every step this year!",
      "A year of vibrant health, boundless energy, and unstoppable confidence in all you do!",
      "May your deepest dreams find their wings and soar into wonderful, tangible realities.",
      "Surrounded by genuine love, deep laughter, and people who make your heart feel truly at home.",
      "Peace in your mind, strength in your soul, and endless magic in your everyday moments.",
      "A magnificent chapter filled with pleasant surprises and unforgettable milestones!"
    ];
    this.mysterySelected = false;

    // Feature 2: Constellation
    this.constellationCanvas = null;
    this.constellationCtx = null;
    this.constellationNodes = [
      { id: 0, x: 0.50, y: 0.32, connected: false }, // top center cleft
      { id: 1, x: 0.32, y: 0.18, connected: false }, // left top lobe
      { id: 2, x: 0.16, y: 0.34, connected: false }, // left outer curve
      { id: 3, x: 0.26, y: 0.58, connected: false }, // left lower
      { id: 4, x: 0.50, y: 0.82, connected: false }, // bottom apex
      { id: 5, x: 0.74, y: 0.58, connected: false }, // right lower
      { id: 6, x: 0.84, y: 0.34, connected: false }, // right outer curve
      { id: 7, x: 0.68, y: 0.18, connected: false }  // right top lobe
    ];
    this.connectedPath = [];
    this.isDrawingConstellation = false;
    this.constellationComplete = false;

    // Feature 3: Balloons
    this.balloonWishes = [
      "May you always find peace in the quiet moments and joy in the loud ones.",
      "May success meet you at every corner and gratitude guide your steps.",
      "May your heart remain brave, tender, and open to life's wonders.",
      "May you be surrounded by people who lift you higher and love you deeper.",
      "May this year be your happiest, brightest, and most magical chapter yet!"
    ];
    this.poppedBalloons = new Set();

    // Feature 4: Scratch Card
    this.scratchCanvas = null;
    this.scratchCtx = null;
    this.isScratching = false;
    this.scratchComplete = false;
    this.scratchThrottled = false;

    // Feature 5: Fortune Orb
    this.fortuneBlessings = [
      "Your kindness creates ripples you may never see, but today they return to you as pure happiness.",
      "New adventures are quietly waiting for your arrival—say yes to every spark of curiosity.",
      "This year will surprise you with how effortlessly things fall into perfect alignment.",
      "You will inspire someone simply by being yourself without reservation.",
      "A long-cherished dream is closer to blooming than you realize. Keep your heart open.",
      "Unexpected laughter and golden memories will fill your calendar in the months ahead.",
      "You possess a quiet strength that illuminates every room you enter. Never forget your power.",
      "This new year of your life is blessed with serenity, fruitful work, and genuine connection.",
      "Doors that once seemed closed will swing wide open with welcoming arms.",
      "Your greatest joy this year will come from a surprise you haven't even imagined yet.",
      "The universe is conspiring in your favor; trust the journey and enjoy the scenery.",
      "A creative spark will ignite a project that brings deep fulfillment and pride.",
      "Peace will guard your thoughts, and joy will anchor your heart through every season.",
      "You will discover a new passion that makes your spirit sing and your days brighter.",
      "Love, gratitude, and good fortune will walk beside you every single day of this chapter.",
      "Your courage in small moments will lead to monumental blessings.",
      "The best is not behind you—it is unfolding right in front of you today.",
      "May your year be as rare, resilient, and luminous as the stars above."
    ];
    this.usedFortunes = new Set();

    // Pull dynamic quotes from configManager if available
    this.refreshConfigQuotes();
  }

  refreshConfigQuotes() {
    if (window.configManager) {
      const q = window.configManager.getQuotes('mysteryGiftMessages');
      if (q && q.length > 0) this.mysteryMessages = q;

      const bw = window.configManager.getQuotes('balloonWishes');
      if (bw && bw.length > 0) this.balloonWishes = bw;

      const fo = window.configManager.getQuotes('fortuneOrbMessages');
      if (fo && fo.length > 0) this.fortuneBlessings = fo;
    }
  }

  init() {
    this.initMysteryGifts();
    this.initConstellation();
    this.initWishBalloons();
    this.initScratchCard();
    this.initFortuneOrb();

    // Listen to theme switches to re-render active interactive elements smoothly
    window.addEventListener('themechanged', () => {
      if (this.constellationCanvas && !this.constellationCanvas.closest('.hidden')) {
        this.renderConstellation();
      }
      if (this.scratchCanvas && !this.scratchComplete) {
        this.paintScratchFoil();
      }
    });
  }

  // =========================================================================
  // 1. CHOOSE YOUR MYSTERY GIFT
  // =========================================================================
  initMysteryGifts() {
    this.refreshConfigQuotes();
    const giftCards = document.querySelectorAll('.mystery-box-card');
    const revealCard = document.getElementById('mystery-reveal-card');
    const revealText = document.getElementById('mystery-reveal-text');
    const continueBtn = document.getElementById('btn-mystery-continue');

    // Check for custom mystery gift images in config
    if (window.configManager) {
      const keys = ['mysteryGift1', 'mysteryGift2', 'mysteryGift3'];
      giftCards.forEach((card, idx) => {
        const imgPath = window.configManager.getImage('interactive', keys[idx]);
        if (imgPath) {
          const boxEl = card.querySelector('.mystery-gift-box');
          if (boxEl) {
            const customImg = document.createElement('img');
            customImg.src = imgPath;
            customImg.alt = 'Mystery Gift';
            customImg.className = 'custom-gift-preview';
            customImg.onerror = () => { customImg.style.display = 'none'; };
            boxEl.prepend(customImg);
          }
        }
      });
    }

    giftCards.forEach((card) => {
      card.addEventListener('click', () => {
        if (this.mysterySelected) return;
        this.mysterySelected = true;

        const boxEl = card.querySelector('.mystery-gift-box');
        boxEl.classList.add('shaking');

        if (this.audio) this.audio.playGiftOpen();

        setTimeout(() => {
          boxEl.classList.remove('shaking');
          boxEl.classList.add('opened');

          // Dim other boxes
          giftCards.forEach(other => {
            if (other !== card) other.classList.add('dimmed');
          });

          // Sparkle burst
          const rect = card.getBoundingClientRect();
          if (this.canvas) {
            this.canvas.createBoxBurst(rect.left + rect.width / 2, rect.top + rect.height / 3);
          }

          // Pick random message
          const randomMsg = this.mysteryMessages[Math.floor(Math.random() * this.mysteryMessages.length)];
          revealText.textContent = `"${randomMsg}"`;
          revealCard.classList.remove('hidden');

          if (continueBtn) {
            continueBtn.disabled = false;
            continueBtn.style.pointerEvents = 'auto';
            continueBtn.classList.remove('hidden');
          }

          if (this.audio) this.audio.playChime();
        }, 600);
      });

      // Keyboard accessibility (Enter / Space)
      card.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          card.click();
        }
      });
    });
  }

  // =========================================================================
  // 2. CONNECT THE STARS (Constellation Puzzle)
  // =========================================================================
  initConstellation() {
    this.constellationCanvas = document.getElementById('constellation-canvas');
    if (!this.constellationCanvas) return;

    this.constellationCtx = this.constellationCanvas.getContext('2d');
    this.resizeConstellationCanvas();
    window.addEventListener('resize', () => this.resizeConstellationCanvas());

    const canvas = this.constellationCanvas;

    // Pointer events (handles Mouse, Touch, and Pen uniformly)
    canvas.addEventListener('pointerdown', (e) => this.handleConstellationPointerDown(e));
    canvas.addEventListener('pointermove', (e) => this.handleConstellationPointerMove(e));
    canvas.addEventListener('pointerup', () => this.handleConstellationPointerUp());
    canvas.addEventListener('pointercancel', () => this.handleConstellationPointerUp());

    // Auto-connect fallback
    const btnAuto = document.getElementById('btn-constellation-auto');
    if (btnAuto) {
      btnAuto.addEventListener('click', () => this.autoConnectConstellation());
    }

    this.renderConstellation();
  }

  resizeConstellationCanvas() {
    if (!this.constellationCanvas) return;
    const rect = this.constellationCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.constellationCanvas.width = rect.width * dpr;
    this.constellationCanvas.height = rect.height * dpr;
    this.constellationCtx.scale(dpr, dpr);
    this.constellationWidth = rect.width;
    this.constellationHeight = rect.height;
    this.renderConstellation();
  }

  getNodePixelCoords(node) {
    return {
      x: node.x * this.constellationWidth,
      y: node.y * this.constellationHeight
    };
  }

  handleConstellationPointerDown(e) {
    if (this.constellationComplete) return;
    this.isDrawingConstellation = true;
    const rect = this.constellationCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    this.checkConstellationNodeHit(x, y);
  }

  handleConstellationPointerMove(e) {
    if (!this.isDrawingConstellation || this.constellationComplete) return;
    const rect = this.constellationCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    this.currentPointerPos = { x, y };
    this.checkConstellationNodeHit(x, y);
    this.renderConstellation();
  }

  handleConstellationPointerUp() {
    this.isDrawingConstellation = false;
    this.currentPointerPos = null;
    this.renderConstellation();
  }

  checkConstellationNodeHit(x, y) {
    const hitRadius = 36; // comfortable touch target
    for (let i = 0; i < this.constellationNodes.length; i++) {
      const node = this.constellationNodes[i];
      const pos = this.getNodePixelCoords(node);
      const dist = Math.hypot(x - pos.x, y - pos.y);

      if (dist < hitRadius) {
        if (!this.connectedPath.includes(node.id)) {
          this.connectedPath.push(node.id);
          node.connected = true;

          if (this.audio) {
            this.audio.playStarNodeConnect(this.connectedPath.length);
          }

          // Check if all connected
          if (this.connectedPath.length === this.constellationNodes.length) {
            this.completeConstellation();
          }
        }
        break;
      }
    }
  }

  autoConnectConstellation() {
    if (this.constellationComplete) return;
    this.connectedPath = [];
    this.constellationNodes.forEach((node, i) => {
      setTimeout(() => {
        this.connectedPath.push(node.id);
        node.connected = true;
        if (this.audio) this.audio.playStarNodeConnect(i + 1);
        this.renderConstellation();

        if (this.connectedPath.length === this.constellationNodes.length) {
          setTimeout(() => this.completeConstellation(), 250);
        }
      }, i * 140);
    });
  }

  completeConstellation() {
    this.constellationComplete = true;
    this.isDrawingConstellation = false;
    this.currentPointerPos = null;
    this.renderConstellation();

    const banner = document.getElementById('constellation-reveal-box');
    const continueBtn = document.getElementById('btn-constellation-continue');

    if (banner) banner.classList.remove('hidden');
    if (continueBtn) {
      continueBtn.disabled = false;
      continueBtn.style.pointerEvents = 'auto';
      continueBtn.classList.remove('hidden');
    }

    if (this.canvas) this.canvas.launchConfetti(80);
    if (this.audio) this.audio.playChime();
  }

  getThemeColors() {
    if (window.themeManager && typeof window.themeManager.getThemeData === 'function') {
      const data = window.themeManager.getThemeData();
      return {
        accent: data.accent || '#F5D78E',
        secondary: data.secondary || '#C4B5FD',
        primary: data.primary || '#7C3AED',
        deep: data.deepSurface || '#240B45',
        light: data.lightSurface || '#E9D5FF'
      };
    }
    return {
      accent: '#F5D78E',
      secondary: '#C4B5FD',
      primary: '#7C3AED',
      deep: '#240B45',
      light: '#E9D5FF'
    };
  }

  renderConstellation() {
    if (!this.constellationCtx) return;
    const ctx = this.constellationCtx;
    const tc = this.getThemeColors();
    ctx.clearRect(0, 0, this.constellationWidth, this.constellationHeight);

    // 1. Draw connected lines
    if (this.connectedPath.length > 1) {
      ctx.save();
      ctx.beginPath();
      const firstPos = this.getNodePixelCoords(this.constellationNodes[this.connectedPath[0]]);
      ctx.moveTo(firstPos.x, firstPos.y);

      for (let i = 1; i < this.connectedPath.length; i++) {
        const p = this.getNodePixelCoords(this.constellationNodes[this.connectedPath[i]]);
        ctx.lineTo(p.x, p.y);
      }

      // If fully complete, close the heart shape back to node 0
      if (this.constellationComplete) {
        ctx.closePath();
      }

      ctx.strokeStyle = this.constellationComplete ? tc.accent : tc.secondary;
      ctx.lineWidth = this.constellationComplete ? 3.5 : 2.5;
      ctx.shadowBlur = this.constellationComplete ? 18 : 10;
      ctx.shadowColor = this.constellationComplete ? tc.accent : tc.primary;
      ctx.stroke();
      ctx.restore();
    }

    // 2. Line to current drag pointer
    if (this.isDrawingConstellation && this.currentPointerPos && this.connectedPath.length > 0) {
      const lastNode = this.constellationNodes[this.connectedPath[this.connectedPath.length - 1]];
      const lastPos = this.getNodePixelCoords(lastNode);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(lastPos.x, lastPos.y);
      ctx.lineTo(this.currentPointerPos.x, this.currentPointerPos.y);
      ctx.strokeStyle = tc.accent;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.restore();
    }

    // 3. Draw star nodes
    this.constellationNodes.forEach((node, idx) => {
      const pos = this.getNodePixelCoords(node);
      const isConn = this.connectedPath.includes(node.id);

      ctx.save();
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, isConn ? 7 : 5, 0, Math.PI * 2);
      ctx.fillStyle = isConn ? '#FFF6D6' : tc.secondary;
      ctx.shadowBlur = isConn ? 18 : 8;
      ctx.shadowColor = isConn ? tc.accent : tc.primary;
      ctx.fill();

      // Outer golden halo on connected
      if (isConn) {
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 12, 0, Math.PI * 2);
        ctx.strokeStyle = tc.accent;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Small starlight sparkle cross
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pos.x - 4, pos.y);
      ctx.lineTo(pos.x + 4, pos.y);
      ctx.moveTo(pos.x, pos.y - 4);
      ctx.lineTo(pos.x, pos.y + 4);
      ctx.stroke();

      ctx.restore();
    });
  }

  // =========================================================================
  // 3. FLOATING WISH BALLOONS
  // =========================================================================
  initWishBalloons() {
    this.refreshConfigQuotes();
    const balloonCards = document.querySelectorAll('.interactive-wish-balloon');
    const counterEl = document.getElementById('balloon-counter-badge');
    const celebrationBox = document.getElementById('balloons-complete-box');
    const continueBtn = document.getElementById('btn-balloons-continue');

    // Populate balloon wish cards dynamically from config
    const wishCards = document.querySelectorAll('.balloon-wish-card');
    wishCards.forEach((card, idx) => {
      if (this.balloonWishes && this.balloonWishes.length > 0) {
        card.textContent = `"${this.balloonWishes[idx % this.balloonWishes.length]}"`;
      }
    });

    balloonCards.forEach((balloon, idx) => {
      balloon.addEventListener('click', () => {
        if (this.poppedBalloons.has(idx)) return;
        this.poppedBalloons.add(idx);

        if (this.audio) this.audio.playBalloonPop();

        // Pop animation
        balloon.classList.add('popped');

        // Sparkle burst at balloon center
        const rect = balloon.getBoundingClientRect();
        if (this.canvas) {
          this.canvas.createBoxBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
        }

        // Reveal wish text
        const wishCard = balloon.parentElement.querySelector('.balloon-wish-card');
        if (wishCard) {
          wishCard.classList.remove('hidden');
          wishCard.classList.add('visible');
        }

        // Update counter
        if (counterEl) {
          counterEl.textContent = `Balloons Popped: ${this.poppedBalloons.size} / 5`;
        }

        // All 5 completed
        if (this.poppedBalloons.size === 5) {
          setTimeout(() => {
            if (celebrationBox) celebrationBox.classList.remove('hidden');
            if (continueBtn) {
              continueBtn.disabled = false;
              continueBtn.style.pointerEvents = 'auto';
              continueBtn.classList.remove('hidden');
            }
            if (this.canvas) this.canvas.launchConfetti(120);
            if (this.audio) this.audio.playConfetti();
          }, 400);
        }
      });

      // Keyboard accessibility
      balloon.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          balloon.click();
        }
      });
    });
  }

  // =========================================================================
  // 4. SCRATCH TO REVEAL (Canvas Scratch Card)
  // =========================================================================
  initScratchCard() {
    this.scratchCanvas = document.getElementById('scratch-canvas');
    if (!this.scratchCanvas) return;

    this.scratchCtx = this.scratchCanvas.getContext('2d', { willReadFrequently: true });
    this.initScratchFoil();

    const canvas = this.scratchCanvas;

    // Pointer events with preventDefault on touch to avoid screen drag
    const onStart = (e) => {
      if (this.scratchComplete) return;
      this.isScratching = true;
      this.scratchAtPoint(e);
    };

    const onMove = (e) => {
      if (!this.isScratching || this.scratchComplete) return;
      if (e.cancelable) e.preventDefault();
      this.scratchAtPoint(e);
    };

    const onEnd = () => {
      this.isScratching = false;
      if (!this.scratchComplete) {
        this.checkScratchPercentage();
      }
    };

    canvas.addEventListener('pointerdown', onStart);
    canvas.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onEnd);
    window.addEventListener('pointercancel', onEnd);

    // Fallback reveal button
    const btnReveal = document.getElementById('btn-scratch-reveal');
    if (btnReveal) {
      btnReveal.addEventListener('click', () => this.autoRevealScratch());
    }
  }

  initScratchFoil() {
    if (!this.scratchCanvas || !this.scratchCtx) return;
    const canvas = this.scratchCanvas;
    const ctx = this.scratchCtx;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;
    const tc = this.getThemeColors();

    // Metallic foil gradient themed to current realm
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, tc.primary);
    grad.addColorStop(0.35, tc.deep);
    grad.addColorStop(0.7, tc.deep);
    grad.addColorStop(1, tc.accent);

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Sparkling golden stardust pattern
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2 + 1, 0, Math.PI * 2);
      ctx.fillStyle = Math.random() > 0.5 ? tc.accent : tc.secondary;
      ctx.globalAlpha = Math.random() * 0.7 + 0.3;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Call to action text on foil
    ctx.save();
    ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.shadowBlur = 8;
    ctx.shadowColor = '#000000';
    ctx.fillText('✨ Scratch with touch or mouse ✨', w / 2, h / 2 - 5);
    ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = tc.accent;
    ctx.fillText('to reveal your birthday blessing', w / 2, h / 2 + 18);
    ctx.restore();
  }

  scratchAtPoint(e) {
    if (!this.scratchCtx || this.scratchComplete) return;
    const rect = this.scratchCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ctx = this.scratchCtx;
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Sound feedback throttled
    if (!this.scratchThrottled && this.audio) {
      this.scratchThrottled = true;
      this.audio.playScratchShimmer();
      setTimeout(() => { this.scratchThrottled = false; }, 120);
    }
  }

  checkScratchPercentage() {
    if (this.scratchComplete || !this.scratchCtx) return;
    const canvas = this.scratchCanvas;
    const ctx = this.scratchCtx;
    const w = canvas.width;
    const h = canvas.height;

    // Sample a 16x16 grid for high performance
    const sampleCols = 16;
    const sampleRows = 16;
    let transparentCount = 0;

    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    for (let r = 0; r < sampleRows; r++) {
      for (let c = 0; c < sampleCols; c++) {
        const x = Math.floor((c + 0.5) * (w / sampleCols));
        const y = Math.floor((r + 0.5) * (h / sampleRows));
        const alpha = data[(y * w + x) * 4 + 3];
        if (alpha < 128) {
          transparentCount++;
        }
      }
    }

    const percentage = transparentCount / (sampleCols * sampleRows);

    if (percentage >= 0.55) {
      this.completeScratch();
    }
  }

  autoRevealScratch() {
    if (this.scratchComplete) return;
    this.completeScratch();
  }

  completeScratch() {
    this.scratchComplete = true;

    // Dissolve canvas foil smoothly
    if (this.scratchCanvas) {
      this.scratchCanvas.style.transition = 'opacity 0.6s ease';
      this.scratchCanvas.style.opacity = '0';
      setTimeout(() => {
        this.scratchCanvas.style.display = 'none';
      }, 600);
    }

    const badge = document.getElementById('scratch-complete-badge');
    const continueBtn = document.getElementById('btn-scratch-continue');

    if (badge) badge.classList.remove('hidden');
    if (continueBtn) {
      continueBtn.disabled = false;
      continueBtn.style.pointerEvents = 'auto';
      continueBtn.classList.remove('hidden');
    }

    if (this.canvas) this.canvas.launchConfetti(90);
    if (this.audio) this.audio.playConfetti();
  }

  // =========================================================================
  // 5. BIRTHDAY FORTUNE GENERATOR (Crystal Orb)
  // =========================================================================
  initFortuneOrb() {
    this.refreshConfigQuotes();
    const orbEl = document.getElementById('fortune-crystal-orb');
    const btnDiscover = document.getElementById('btn-discover-fortune');
    const fortuneCard = document.getElementById('fortune-display-card');
    const fortuneText = document.getElementById('fortune-blessing-text');
    const continueBtn = document.getElementById('btn-fortune-continue');

    // Check for custom orb image
    if (orbEl && window.configManager) {
      const orbImg = window.configManager.getImage('interactive', 'fortuneOrb');
      if (orbImg) {
        orbEl.style.backgroundImage = `url("${orbImg}")`;
        orbEl.style.backgroundSize = 'cover';
      }
    }

    if (!btnDiscover) return;

    btnDiscover.addEventListener('click', () => {
      btnDiscover.disabled = true;
      btnDiscover.style.pointerEvents = 'none';

      // Animate orb glow & rotation
      if (orbEl) orbEl.classList.add('channeling');
      if (this.audio) this.audio.playOrbPulse();

      setTimeout(() => {
        if (orbEl) orbEl.classList.remove('channeling');

        // Pick unique unshown fortune
        if (this.usedFortunes.size >= this.fortuneBlessings.length) {
          this.usedFortunes.clear();
        }

        const availableIndices = [];
        for (let i = 0; i < this.fortuneBlessings.length; i++) {
          if (!this.usedFortunes.has(i)) availableIndices.push(i);
        }

        const chosenIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
        this.usedFortunes.add(chosenIndex);

        if (fortuneText) {
          fortuneText.textContent = `"${this.fortuneBlessings[chosenIndex]}"`;
        }
        if (fortuneCard) {
          fortuneCard.classList.remove('hidden');
          fortuneCard.classList.add('visible');
        }

        // Allow drawing another or continuing
        btnDiscover.disabled = false;
        btnDiscover.style.pointerEvents = 'auto';
        btnDiscover.innerHTML = '<span>Draw Another Blessing ✦</span>';

        if (continueBtn) {
          continueBtn.disabled = false;
          continueBtn.style.pointerEvents = 'auto';
          continueBtn.classList.remove('hidden');
        }

        if (this.canvas) this.canvas.createBoxBurst(window.innerWidth / 2, window.innerHeight * 0.4);
      }, 900);
    });
  }

  // =========================================================================
  // MASTER RESET (Called when visitor restarts the journey)
  // =========================================================================
  resetAll() {
    // 1. Reset Mystery Gifts
    this.mysterySelected = false;
    document.querySelectorAll('.mystery-box-card').forEach(c => {
      c.classList.remove('dimmed');
      const box = c.querySelector('.mystery-gift-box');
      if (box) box.classList.remove('opened', 'shaking');
    });
    const mReveal = document.getElementById('mystery-reveal-card');
    if (mReveal) mReveal.classList.add('hidden');
    const mBtn = document.getElementById('btn-mystery-continue');
    if (mBtn) {
      mBtn.disabled = true;
      mBtn.classList.add('hidden');
    }

    // 2. Reset Constellation
    this.constellationComplete = false;
    this.connectedPath = [];
    this.constellationNodes.forEach(n => { n.connected = false; });
    const cReveal = document.getElementById('constellation-reveal-box');
    if (cReveal) cReveal.classList.add('hidden');
    const cBtn = document.getElementById('btn-constellation-continue');
    if (cBtn) {
      cBtn.disabled = true;
      cBtn.classList.add('hidden');
    }
    this.renderConstellation();

    // 3. Reset Balloons
    this.poppedBalloons.clear();
    document.querySelectorAll('.interactive-wish-balloon').forEach(b => {
      b.classList.remove('popped');
    });
    document.querySelectorAll('.balloon-wish-card').forEach(w => {
      w.classList.remove('visible');
      w.classList.add('hidden');
    });
    const bCounter = document.getElementById('balloon-counter-badge');
    if (bCounter) bCounter.textContent = 'Balloons Popped: 0 / 5';
    const bCelebration = document.getElementById('balloons-complete-box');
    if (bCelebration) bCelebration.classList.add('hidden');
    const bBtn = document.getElementById('btn-balloons-continue');
    if (bBtn) {
      bBtn.disabled = true;
      bBtn.classList.add('hidden');
    }

    // 4. Reset Scratch Card
    this.scratchComplete = false;
    if (this.scratchCanvas) {
      this.scratchCanvas.style.display = 'block';
      this.scratchCanvas.style.opacity = '1';
      this.initScratchFoil();
    }
    const sBadge = document.getElementById('scratch-complete-badge');
    if (sBadge) sBadge.classList.add('hidden');
    const sBtn = document.getElementById('btn-scratch-continue');
    if (sBtn) {
      sBtn.disabled = true;
      sBtn.classList.add('hidden');
    }

    // 5. Reset Fortune Orb
    this.usedFortunes.clear();
    const fCard = document.getElementById('fortune-display-card');
    if (fCard) {
      fCard.classList.remove('visible');
      fCard.classList.add('hidden');
    }
    const fBtnDiscover = document.getElementById('btn-discover-fortune');
    if (fBtnDiscover) {
      fBtnDiscover.disabled = false;
      fBtnDiscover.style.pointerEvents = 'auto';
      fBtnDiscover.innerHTML = '<span>Discover Your Birthday Blessing 🔮</span>';
    }
    const fBtnContinue = document.getElementById('btn-fortune-continue');
    if (fBtnContinue) {
      fBtnContinue.disabled = true;
      fBtnContinue.classList.add('hidden');
    }
  }
}

// Global instance
window.interactiveBirthdayFeatures = new InteractiveBirthdayFeatures();
