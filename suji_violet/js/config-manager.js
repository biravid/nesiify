/**
 * ============================================================================
 * Configuration Manager (js/config-manager.js)
 * ============================================================================
 * 
 * Responsibilities:
 * - Reads, validates, and provides safe access to BIRTHDAY_CONFIG
 * - Injects customer-specific content, recipient names, headings, and quotes
 * - Controls theme selection based on config.settings.theme
 * - Manages image resolution and prevents broken image icons
 * - Controls feature toggles and adjusts screen flows accordingly
 * - Provides animation settings to canvas, typewriter, and transition engines
 */

(function () {
  'use strict';

  class ConfigManager {
    constructor() {
      this.config = this.loadConfig();
      this.initialized = false;
    }

    loadConfig() {
      const cfg = (typeof window !== 'undefined' && window.BIRTHDAY_CONFIG) ? window.BIRTHDAY_CONFIG : {};

      // Safe deep fallback defaults
      return {
        settings: Object.assign({
          title: "A Little Birthday Magic ✨",
          description: "An interactive, magical birthday celebration experience made with love.",
          recipientName: "Special Someone",
          recipientAge: "",
          theme: "violet",
          language: "en"
        }, cfg.settings || {}),

        birthdayInfo: Object.assign({
          mainHeading: "A Little Birthday Magic",
          subtitle: "Some moments deserve a little magic.",
          personalGreeting: "Wishing you a celebration as radiant and wonderful as you are.",
          finalMessage: "Your day. Your happiness. Your magic.",
          personalSignature: "Forever celebrating you,",
          senderName: "With All My Love & Warmest Wishes"
        }, cfg.birthdayInfo || {}),

        screens: cfg.screens || {},

        quotes: Object.assign({
          welcomeQuotes: [
            "Something special is waiting for you...",
            "A quiet moment of magic created just for your special day."
          ],
          magicQuotes: [
            "Some days bring quiet happiness.",
            "Some moments become cherished memories.",
            "And some days deserve to be celebrated forever.",
            "Today is one of those special days.",
            "Because today is all about celebrating you."
          ],
          birthdayWishes: [
            "May your day be filled with warm smiles, joyful laughter, and unexpected delights.",
            "May every wish you whisper today take flight into beautiful reality."
          ],
          letterParagraphs: [
            "May your life always be filled with reasons to smile, beautiful memories to cherish, people who make your heart happy, and dreams that turn into reality.",
            "May this new chapter bring endless happiness, unexpected blessings, exciting adventures, and everything your heart has quietly wished for.",
            "Never stop shining your unique light. The world is a whole lot brighter and kinder simply because you are in it.",
            "Your strength, your gentle spirit, and your genuine warmth leave an imprint on everyone around you.",
            "You deserve all the happiness today, tomorrow, and throughout all the beautiful years ahead."
          ],
          scratchCardMessages: [
            "May this upcoming year bring extraordinary breakthroughs, quiet peace, joyful reunions, and dreams unfolding even more beautifully than you imagined. Happy Birthday! 💜"
          ],
          mysteryGiftMessages: [
            "May unexpected blessings, heartfelt joy, and exciting adventures meet you at every single step this year!",
            "A year of vibrant health, boundless energy, and unstoppable confidence in all you set out to achieve!"
          ],
          balloonWishes: [
            "May you always find peace in the quiet moments and joy in the loud ones.",
            "May success meet you at every corner and gratitude guide your steps.",
            "May your heart remain brave, tender, and open to life's wonders.",
            "May you be surrounded by people who lift you higher and love you deeper.",
            "May this year be your happiest, brightest, and most magical chapter yet!"
          ],
          fortuneOrbMessages: [
            "The stars forecast a year of profound creative energy, unexpected travel, and cherished new friendships.",
            "A long-awaited dream is quietly aligning to come true in ways that will exceed your expectations."
          ],
          finalWishes: [
            "Happy Birthday! May your year ahead be truly extraordinary! 🌟",
            "May all your dreams sparkle into reality this year! 💜",
            "Cheers to you, your journey, and all the magic yet to come! 🥂"
          ]
        }, cfg.quotes || {}),

        images: cfg.images || {
          common: { logo: "", background: "", profile: "" },
          gift: { closedGift: "", openedGift: "" },
          magic: { butterfly: "", background: "" },
          birthday: { cake: "", candles: "", balloons: "" },
          letter: { envelope: "", waxSeal: "", paperBackground: "" },
          memories: ["", "", ""],
          interactive: { mysteryGift1: "", mysteryGift2: "", mysteryGift3: "", fortuneOrb: "", scratchCard: "" },
          finale: { background: "", mainImage: "" }
        },

        music: Object.assign({
          backgroundMusic: "",
          birthdaySong: "",
          celebrationSound: "",
          enableBackgroundMusic: true,
          enableSoundEffects: true,
          autoplay: false
        }, cfg.music || {}),

        features: Object.assign({
          giftOpening: true,
          butterflyEffects: true,
          cakeAndCandles: true,
          birthdayLetter: true,
          scratchCard: true,
          mysteryGifts: true,
          wishBalloons: true,
          fortuneOrb: true,
          constellation: true,
          fireworks: true,
          backgroundMusic: true,
          soundEffects: true,
          photoMemories: false
        }, cfg.features || {}),

        animations: Object.assign({
          cinematicTransitionDuration: 650,
          giftOpeningDelay: 600,
          letterAnimationSpeed: 24,
          typewriterSpeed: 24,
          candleLightingDelay: 340,
          confettiIntensity: 140,
          fireworksDuration: 18000,
          floatingParticles: {
            enabled: true,
            count: 45,
            speed: 1.0,
            sparkleChance: 0.15
          }
        }, cfg.animations || {})
      };
    }

    // --- Accessor Methods ---

    getSetting(key, fallback = '') {
      return (this.config.settings && this.config.settings[key] !== undefined)
        ? this.config.settings[key]
        : fallback;
    }

    getRecipientName() {
      const name = this.getSetting('recipientName', '').trim();
      return name || 'Special Someone';
    }

    getRecipientAge() {
      return this.getSetting('recipientAge', '');
    }

    formatText(text) {
      if (!text || typeof text !== 'string') return '';
      const name = this.getRecipientName();
      const age = this.getRecipientAge();
      const sender = this.config.birthdayInfo.senderName || '';
      return text
        .replace(/\{NAME\}/g, name.toUpperCase())
        .replace(/\{name\}/gi, name)
        .replace(/\{recipient\}/gi, name)
        .replace(/\{age\}/gi, age)
        .replace(/\{sender\}/gi, sender);
    }

    getBirthdayInfo(key, fallback = '') {
      return (this.config.birthdayInfo && this.config.birthdayInfo[key])
        ? this.formatText(this.config.birthdayInfo[key])
        : fallback;
    }

    getScreenContent(screenId) {
      return (this.config.screens && this.config.screens[screenId]) ? this.config.screens[screenId] : {};
    }

    getQuotes(category) {
      const list = this.config.quotes && Array.isArray(this.config.quotes[category])
        ? this.config.quotes[category]
        : [];
      return list.map(q => this.formatText(q));
    }

    getRandomQuote(category, fallback = '') {
      const list = this.getQuotes(category);
      if (list.length === 0) return fallback;
      const index = Math.floor(Math.random() * list.length);
      return list[index];
    }

    getLetterText() {
      const recipient = this.getRecipientName();
      const paragraphs = this.getQuotes('letterParagraphs');
      const sig = this.formatText(this.config.birthdayInfo.personalSignature || 'Forever celebrating you,');
      const sender = this.formatText(this.config.birthdayInfo.senderName || '');

      let letter = `Dearest ${recipient},\n\n`;
      if (paragraphs.length > 0) {
        letter += paragraphs.join('\n\n') + '\n\n';
      } else {
        letter += `May your special day be filled with endless smiles and cherished moments.\n\n`;
      }
      letter += `${sig}\n${sender}`.trim();
      return letter;
    }

    getImage(category, key) {
      try {
        if (this.config.images && this.config.images[category] && typeof this.config.images[category][key] === 'string') {
          const path = this.config.images[category][key].trim();
          return path.length > 0 ? path : null;
        }
      } catch (e) {}
      return null;
    }

    hasImage(category, key) {
      return this.getImage(category, key) !== null;
    }

    getValidMemories() {
      if (!this.config.images || !Array.isArray(this.config.images.memories)) return [];
      return this.config.images.memories
        .filter(m => typeof m === 'string' && m.trim().length > 0)
        .map(m => m.trim());
    }

    isFeatureEnabled(featureKey) {
      if (!this.config.features) return true;
      return this.config.features[featureKey] !== false;
    }

    getAnimationSetting(key, fallback = 650) {
      if (this.config.animations && this.config.animations[key] !== undefined) {
        return this.config.animations[key];
      }
      return fallback;
    }

    // --- Theme Application ---

    applyConfiguredTheme() {
      const themeId = this.getSetting('theme', 'violet').toLowerCase();
      const validThemes = ['violet', 'sapphire', 'rose', 'emerald'];
      const targetTheme = validThemes.includes(themeId) ? themeId : 'violet';

      // Find or create theme stylesheet link
      let themeLink = document.getElementById('theme-stylesheet') || document.querySelector('link[href*="themes/"]');
      const expectedHref = `css/themes/${targetTheme}.css`;

      if (themeLink) {
        if (themeLink.getAttribute('href') !== expectedHref) {
          themeLink.setAttribute('href', expectedHref);
        }
      } else {
        themeLink = document.createElement('link');
        themeLink.id = 'theme-stylesheet';
        themeLink.rel = 'stylesheet';
        themeLink.href = expectedHref;
        document.head.appendChild(themeLink);
      }

      // Set data-theme on html element
      document.documentElement.setAttribute('data-theme', targetTheme);

      // Inform themeManager and canvas if already loaded
      if (window.themeManager && typeof window.themeManager.applyThemeId === 'function') {
        window.themeManager.applyThemeId(targetTheme);
      }
    }

    // --- DOM Content Application ---

    applyConfigToDOM() {
      if (this.initialized) return;
      this.initialized = true;

      const recipient = this.getRecipientName();

      // 1. Title & Meta
      const customTitle = this.getSetting('title', '');
      if (customTitle) {
        document.title = this.formatText(customTitle);
      }
      const customDesc = this.getSetting('description', '');
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && customDesc) {
        metaDesc.setAttribute('content', this.formatText(customDesc));
      }

      // 2. Screen 1
      const s1 = this.getScreenContent('screen1');
      const s1Pre = document.querySelector('#screen-1-door .mystery-text');
      if (s1Pre && s1.pretitle) s1Pre.textContent = this.formatText(s1.pretitle);

      const s1Head = document.querySelector('#screen-1-door .gradient-heading');
      if (s1Head && s1.heading) s1Head.textContent = this.formatText(s1.heading);

      const btnOpen = document.getElementById('btn-open-gift');
      if (btnOpen && s1.openGiftButton) {
        btnOpen.innerHTML = `<span>${this.formatText(s1.openGiftButton)}</span>`;
      }

      const s1MPre = document.querySelector('#screen-1-mystery .mystery-text');
      if (s1MPre && s1.mysteryPretitle) s1MPre.textContent = this.formatText(s1.mysteryPretitle);

      const s1MHead = document.querySelector('#screen-1-mystery .gradient-heading');
      if (s1MHead && s1.mysteryHeading) s1MHead.textContent = this.formatText(s1.mysteryHeading);

      const s1MSub = document.querySelector('#screen-1-mystery .reveal-birthday-subtitle');
      if (s1MSub && s1.mysterySubtitle) s1MSub.textContent = this.formatText(s1.mysterySubtitle);

      const btnMContinue = document.getElementById('btn-mystery-continue');
      if (btnMContinue && s1.continueButton) {
        btnMContinue.innerHTML = `<span>${this.formatText(s1.continueButton)}</span>`;
      }

      // 3. Screen 2
      const s2 = this.getScreenContent('screen2');
      if (s2.anticipationLines && Array.isArray(s2.anticipationLines)) {
        if (s2.anticipationLines[0]) {
          const l1 = document.querySelector('#line-1 span:not(.star-accent)');
          if (l1) l1.textContent = this.formatText(s2.anticipationLines[0]);
        }
        if (s2.anticipationLines[1]) {
          const l2 = document.querySelector('#line-2 span:not(.star-accent)');
          if (l2) l2.textContent = this.formatText(s2.anticipationLines[1]);
        }
      }
      const climaxEl = document.getElementById('line-climax');
      if (climaxEl) {
        const defaultClimax = `Because today is ${recipient}'s day! 💜`;
        climaxEl.textContent = s2.anticipationClimax ? this.formatText(s2.anticipationClimax) : defaultClimax;
      }
      const btnMagicNext = document.getElementById('btn-magic-next');
      if (btnMagicNext && s2.nextButton) {
        btnMagicNext.innerHTML = `<span>${this.formatText(s2.nextButton)}</span>`;
      }

      // Screen 2 Constellation
      const cPre = document.querySelector('#screen-2-constellation .mystery-text');
      if (cPre && s2.constellationPretitle) cPre.textContent = this.formatText(s2.constellationPretitle);

      const cHead = document.querySelector('#screen-2-constellation .gradient-heading');
      if (cHead && s2.constellationHeading) cHead.textContent = this.formatText(s2.constellationHeading);

      const cSub = document.querySelector('#screen-2-constellation .reveal-birthday-subtitle');
      if (cSub && s2.constellationSubtitle) cSub.textContent = this.formatText(s2.constellationSubtitle);

      const btnConstAuto = document.getElementById('btn-constellation-auto');
      if (btnConstAuto && s2.constellationAutoButton) btnConstAuto.textContent = this.formatText(s2.constellationAutoButton);

      const cBannerTitle = document.querySelector('.constellation-reveal-title');
      if (cBannerTitle && s2.constellationBannerTitle) cBannerTitle.textContent = this.formatText(s2.constellationBannerTitle);

      const cBannerMsg = document.querySelector('.constellation-reveal-msg');
      if (cBannerMsg && s2.constellationBannerMessage) cBannerMsg.textContent = `"${this.formatText(s2.constellationBannerMessage)}"`;

      const btnConstContinue = document.getElementById('btn-constellation-continue');
      if (btnConstContinue && s2.continueButton) {
        btnConstContinue.innerHTML = `<span>${this.formatText(s2.continueButton)}</span>`;
      }

      // 4. Screen 3
      const s3 = this.getScreenContent('screen3');
      const btnCandles = document.getElementById('btn-light-candles');
      if (btnCandles && s3.candleButton) {
        btnCandles.innerHTML = `<span>${this.formatText(s3.candleButton)}</span>`;
      }

      const cakeTitle = document.querySelector('.reveal-birthday-title');
      if (cakeTitle) {
        cakeTitle.textContent = s3.revealTitle ? this.formatText(s3.revealTitle) : `HAPPY BIRTHDAY, ${recipient.toUpperCase()}! 🎂`;
      }

      const cakeSub = document.querySelector('.cake-reveal-content .reveal-birthday-subtitle');
      if (cakeSub && s3.revealSubtitle) cakeSub.textContent = this.formatText(s3.revealSubtitle);

      const btnCakeNext = document.getElementById('btn-cake-next');
      if (btnCakeNext && s3.cakeNextButton) {
        btnCakeNext.innerHTML = `<span>${this.formatText(s3.cakeNextButton)}</span>`;
      }

      // Wish balloons
      const bPre = document.querySelector('#screen-3-balloons .mystery-text');
      if (bPre && s3.balloonsPretitle) bPre.textContent = this.formatText(s3.balloonsPretitle);

      const bHead = document.querySelector('#screen-3-balloons .gradient-heading');
      if (bHead && s3.balloonsHeading) bHead.textContent = this.formatText(s3.balloonsHeading);

      const bSub = document.querySelector('#screen-3-balloons .reveal-birthday-subtitle');
      if (bSub && s3.balloonsSubtitle) bSub.textContent = this.formatText(s3.balloonsSubtitle);

      const btnBalloonsContinue = document.getElementById('btn-balloons-continue');
      if (btnBalloonsContinue && s3.continueButton) {
        btnBalloonsContinue.innerHTML = `<span>${this.formatText(s3.continueButton)}</span>`;
      }

      // 5. Screen 4
      const s4 = this.getScreenContent('screen4');
      const envPre = document.querySelector('.envelope-pretitle');
      if (envPre && s4.pretitle) envPre.textContent = this.formatText(s4.pretitle);

      const btnOpenLetter = document.getElementById('btn-open-letter');
      if (btnOpenLetter && s4.openLetterButton) {
        btnOpenLetter.innerHTML = `<span>${this.formatText(s4.openLetterButton)}</span>`;
      }

      const crestTitle = document.querySelector('.letter-crest span:last-child');
      if (crestTitle && s4.letterCrestTitle) crestTitle.textContent = this.formatText(s4.letterCrestTitle);

      const btnSkip = document.getElementById('btn-skip-typing');
      if (btnSkip && s4.skipTypingButton) btnSkip.textContent = this.formatText(s4.skipTypingButton);

      const btnLetterNext = document.getElementById('btn-letter-next');
      if (btnLetterNext && s4.letterNextButton) {
        btnLetterNext.innerHTML = `<span>${this.formatText(s4.letterNextButton)}</span>`;
      }

      // Scratch card
      const scrPre = document.querySelector('#screen-4-scratch .mystery-text');
      if (scrPre && s4.scratchPretitle) scrPre.textContent = this.formatText(s4.scratchPretitle);

      const scrHead = document.querySelector('#screen-4-scratch .gradient-heading');
      if (scrHead && s4.scratchHeading) scrHead.textContent = this.formatText(s4.scratchHeading);

      const scrSub = document.querySelector('#screen-4-scratch .reveal-birthday-subtitle');
      if (scrSub && s4.scratchSubtitle) scrSub.textContent = this.formatText(s4.scratchSubtitle);

      const btnScratchReveal = document.getElementById('btn-scratch-reveal');
      if (btnScratchReveal && s4.scratchFallbackButton) btnScratchReveal.textContent = this.formatText(s4.scratchFallbackButton);

      const btnScratchContinue = document.getElementById('btn-scratch-continue');
      if (btnScratchContinue && s4.continueButton) {
        btnScratchContinue.innerHTML = `<span>${this.formatText(s4.continueButton)}</span>`;
      }

      // 6. Screen 5
      const s5 = this.getScreenContent('screen5');
      const fortPre = document.querySelector('#screen-5-fortune .mystery-text');
      if (fortPre && s5.fortunePretitle) fortPre.textContent = this.formatText(s5.fortunePretitle);

      const fortHead = document.querySelector('#screen-5-fortune .gradient-heading');
      if (fortHead && s5.fortuneHeading) fortHead.textContent = this.formatText(s5.fortuneHeading);

      const fortSub = document.querySelector('#screen-5-fortune .reveal-birthday-subtitle');
      if (fortSub && s5.fortuneSubtitle) fortSub.textContent = this.formatText(s5.fortuneSubtitle);

      const btnFortune = document.getElementById('btn-discover-fortune');
      if (btnFortune && s5.fortuneTriggerButton) {
        btnFortune.innerHTML = `<span>${this.formatText(s5.fortuneTriggerButton)}</span>`;
      }

      const btnFortContinue = document.getElementById('btn-fortune-continue');
      if (btnFortContinue && s5.fortuneContinueButton) {
        btnFortContinue.innerHTML = `<span>${this.formatText(s5.fortuneContinueButton)}</span>`;
      }

      const finaleTitle = document.querySelector('.finale-title');
      if (finaleTitle) {
        finaleTitle.textContent = s5.finaleTitle ? this.formatText(s5.finaleTitle) : `MAKE A WISH, ${recipient.toUpperCase()}! ✨`;
      }

      const finaleSub = document.querySelector('.finale-subtitle');
      if (finaleSub && s5.finaleSubtitle) finaleSub.textContent = this.formatText(s5.finaleSubtitle);

      const finaleClimax = document.querySelector('.finale-climax');
      if (finaleClimax && s5.finaleClimax) finaleClimax.textContent = this.formatText(s5.finaleClimax);

      const btnRestart = document.getElementById('btn-restart');
      if (btnRestart && s5.restartButton) {
        btnRestart.innerHTML = `<span>${this.formatText(s5.restartButton)}</span>`;
      }

      const btnShare = document.getElementById('btn-share');
      if (btnShare && s5.shareButton) {
        btnShare.innerHTML = `<span>${this.formatText(s5.shareButton)}</span>`;
      }

      // 7. Image Placeholders & Custom Overlays
      this.applyImageConfig();

      // 8. Feature Visibility Application
      this.applyFeatureVisibility();
    }

    applyImageConfig() {
      // Common Logo
      const logoPath = this.getImage('common', 'logo');
      if (logoPath) {
        const brandBadge = document.querySelector('.brand-badge');
        if (brandBadge && !brandBadge.querySelector('.custom-brand-logo')) {
          const img = document.createElement('img');
          img.src = logoPath;
          img.alt = 'Logo';
          img.className = 'custom-brand-logo';
          img.onerror = () => { img.style.display = 'none'; };
          brandBadge.prepend(img);
        }
      }

      // Common Background
      const bgPath = this.getImage('common', 'background');
      if (bgPath) {
        const testImg = new Image();
        testImg.onload = () => {
          document.body.style.backgroundImage = `url("${bgPath}"), radial-gradient(circle at 50% 25%, var(--deep-surface) 0%, var(--bg-color) 100%)`;
          document.body.style.backgroundSize = 'cover';
          document.body.style.backgroundPosition = 'center';
        };
        testImg.src = bgPath;
      }

      // Profile Picture
      const profilePath = this.getImage('common', 'profile');
      if (profilePath) {
        const doorScene = document.getElementById('screen-1-door');
        if (doorScene && !doorScene.querySelector('.custom-profile-avatar')) {
          const pImg = document.createElement('img');
          pImg.src = profilePath;
          pImg.alt = 'Recipient Profile';
          pImg.className = 'custom-profile-avatar';
          pImg.onerror = () => { pImg.style.display = 'none'; };
          const heading = doorScene.querySelector('.gradient-heading');
          if (heading) {
            doorScene.insertBefore(pImg, heading);
          }
        }
      }

      // Closed Gift Image
      const giftImgPath = this.getImage('gift', 'closedGift');
      if (giftImgPath) {
        const giftBox = document.getElementById('interactive-gift-box');
        if (giftBox && !giftBox.querySelector('.custom-gift-preview')) {
          const gImg = document.createElement('img');
          gImg.src = giftImgPath;
          gImg.alt = 'Surprise Gift Box';
          gImg.className = 'custom-gift-preview';
          gImg.onerror = () => { gImg.style.display = 'none'; };
          giftBox.appendChild(gImg);
        }
      }

      // Birthday Cake Image
      const cakeImgPath = this.getImage('birthday', 'cake');
      if (cakeImgPath) {
        const cakeStage = document.getElementById('cake-stage');
        if (cakeStage && !cakeStage.querySelector('.custom-cake-preview')) {
          const cImg = document.createElement('img');
          cImg.src = cakeImgPath;
          cImg.alt = 'Birthday Cake';
          cImg.className = 'custom-cake-preview';
          cImg.onerror = () => { cImg.style.display = 'none'; };
          cakeStage.appendChild(cImg);
        }
      }

      // Envelope Image
      const envImgPath = this.getImage('letter', 'envelope');
      if (envImgPath) {
        const envBox = document.getElementById('envelope-box');
        if (envBox && !envBox.querySelector('.custom-envelope-preview')) {
          const eImg = document.createElement('img');
          eImg.src = envImgPath;
          eImg.alt = 'Birthday Envelope';
          eImg.className = 'custom-envelope-preview';
          eImg.onerror = () => { eImg.style.display = 'none'; };
          envBox.appendChild(eImg);
        }
      }

      // Custom Parchment Paper
      const paperPath = this.getImage('letter', 'paperBackground');
      if (paperPath) {
        const letterCard = document.getElementById('expanded-letter');
        if (letterCard) {
          const testImg = new Image();
          testImg.onload = () => {
            letterCard.style.backgroundImage = `url("${paperPath}")`;
            letterCard.style.backgroundSize = 'cover';
          };
          testImg.src = paperPath;
        }
      }

      // Custom Scratch Card Background
      const scratchUnderlayerPath = this.getImage('interactive', 'scratchCard');
      if (scratchUnderlayerPath) {
        const underlayer = document.getElementById('scratch-underlayer');
        if (underlayer) {
          const testImg = new Image();
          testImg.onload = () => {
            underlayer.style.backgroundImage = `url("${scratchUnderlayerPath}")`;
            underlayer.style.backgroundSize = 'cover';
          };
          testImg.src = scratchUnderlayerPath;
        }
      }

      // Finale Main Celebration Image
      const finaleImgPath = this.getImage('finale', 'mainImage');
      if (finaleImgPath) {
        const finaleCard = document.querySelector('.finale-card');
        if (finaleCard && !finaleCard.querySelector('.custom-finale-image')) {
          const fImg = document.createElement('img');
          fImg.src = finaleImgPath;
          fImg.alt = 'Birthday Celebration';
          fImg.className = 'custom-finale-image';
          fImg.onerror = () => { fImg.style.display = 'none'; };
          const title = finaleCard.querySelector('.finale-title');
          if (title) {
            finaleCard.insertBefore(fImg, title);
          }
        }
      }

      // Photo Memories Gallery (only if enabled AND has valid images)
      if (this.isFeatureEnabled('photoMemories')) {
        const memories = this.getValidMemories();
        if (memories.length > 0) {
          this.renderPhotoMemories(memories);
        }
      }
    }

    renderPhotoMemories(images) {
      // Insert photo memories card into Screen 3 (Cake & Celebration) or Screen 4
      const existing = document.getElementById('photo-memories-container');
      if (existing) return;

      const targetScene = document.getElementById('screen-3-cake');
      if (!targetScene) return;

      const wrapper = document.createElement('div');
      wrapper.id = 'photo-memories-container';
      wrapper.className = 'photo-memories-wrapper';
      wrapper.setAttribute('aria-label', 'Cherished Birthday Memories');

      let html = `<h3 class="memories-title">✦ Cherished Memories ✦</h3><div class="memories-grid">`;
      images.forEach((imgUrl, i) => {
        html += `
          <div class="memory-card">
            <img src="${imgUrl}" alt="Memory ${i + 1}" class="memory-img" onerror="this.parentElement.style.display='none'">
          </div>`;
      });
      html += `</div>`;
      wrapper.innerHTML = html;

      const cakeRevealBox = document.getElementById('cake-reveal-box');
      if (cakeRevealBox) {
        cakeRevealBox.insertBefore(wrapper, cakeRevealBox.querySelector('#btn-cake-next'));
      }
    }

    applyFeatureVisibility() {
      // Butterflies
      if (!this.isFeatureEnabled('butterflyEffects')) {
        const bf = document.querySelector('.butterflies-scene');
        if (bf) bf.style.display = 'none';
      }

      // Audio Controls
      const musicConfig = this.config.music;
      const soundBtn = document.getElementById('btn-toggle-sound');
      if (soundBtn) {
        if (!musicConfig.enableBackgroundMusic && !musicConfig.enableSoundEffects) {
          soundBtn.style.display = 'none';
        }
      }
    }

    init() {
      this.applyConfiguredTheme();
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => this.applyConfigToDOM());
      } else {
        this.applyConfigToDOM();
      }
    }
  }

  // Expose singleton globally
  window.configManager = new ConfigManager();
  window.configManager.init();

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = window.configManager;
  }
})();
