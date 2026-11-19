/**
 * A LITTLE BIRTHDAY MAGIC - Master Application Controller
 * Manages 5-screen journey, sub-scene cinematic transitions,
 * interactive feature integration, audio, canvas effects, and accessibility.
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // DOM References
  // =========================================================================
  const canvasEl = document.getElementById('magic-canvas');
  const btnToggleSound = document.getElementById('btn-toggle-sound');
  const toastEl = document.getElementById('toast');
  const toastMsgEl = document.getElementById('toast-message');
  const progressSteps = document.querySelectorAll('.progress-step');

  // Screen 1 Elements
  const screen1 = document.getElementById('screen-1');
  const screen1Door = document.getElementById('screen-1-door');
  const screen1Mystery = document.getElementById('screen-1-mystery');
  const giftBox = document.getElementById('interactive-gift-box');
  const giftBeam = document.getElementById('gift-beam');
  const btnOpenGift = document.getElementById('btn-open-gift');
  const btnMysteryContinue = document.getElementById('btn-mystery-continue');

  // Screen 2 Elements
  const screen2 = document.getElementById('screen-2');
  const screen2Magic = document.getElementById('screen-2-magic');
  const screen2Constellation = document.getElementById('screen-2-constellation');
  const line1 = document.getElementById('line-1');
  const line2 = document.getElementById('line-2');
  const lineClimax = document.getElementById('line-climax');
  const btnMagicNext = document.getElementById('btn-magic-next');
  const btnConstellationContinue = document.getElementById('btn-constellation-continue');

  // Screen 3 Elements
  const screen3 = document.getElementById('screen-3');
  const screen3Cake = document.getElementById('screen-3-cake');
  const screen3Balloons = document.getElementById('screen-3-balloons');
  const candles = document.querySelectorAll('.candle');
  const btnLightCandles = document.getElementById('btn-light-candles');
  const cakeRevealBox = document.getElementById('cake-reveal-box');
  const btnCakeNext = document.getElementById('btn-cake-next');
  const btnBalloonsContinue = document.getElementById('btn-balloons-continue');

  // Screen 4 Elements
  const screen4 = document.getElementById('screen-4');
  const screen4Letter = document.getElementById('screen-4-letter');
  const screen4Scratch = document.getElementById('screen-4-scratch');
  const envelopeBox = document.getElementById('envelope-box');
  const btnOpenLetter = document.getElementById('btn-open-letter');
  const expandedLetter = document.getElementById('expanded-letter');
  const letterContent = document.getElementById('letter-content');
  const btnSkipTyping = document.getElementById('btn-skip-typing');
  const btnLetterNext = document.getElementById('btn-letter-next');
  const btnScratchContinue = document.getElementById('btn-scratch-continue');

  // Screen 5 Elements
  const screen5 = document.getElementById('screen-5');
  const screen5Fortune = document.getElementById('screen-5-fortune');
  const screen5Finale = document.getElementById('screen-5-finale');
  const btnDiscoverFortune = document.getElementById('btn-discover-fortune');
  const btnFortuneContinue = document.getElementById('btn-fortune-continue');
  const btnRestart = document.getElementById('btn-restart');
  const btnShare = document.getElementById('btn-share');
  const finaleFloaters = document.getElementById('finale-floaters');

  // =========================================================================
  // State Machine
  // =========================================================================
  let currentScreen = 1;
  let isTransitioning = false;
  let typewriterInstance = null;
  let toastTimer = null;

  function getLetterText() {
    if (window.configManager && typeof window.configManager.getLetterText === 'function') {
      return window.configManager.getLetterText();
    }
    return `May your life always be filled with reasons to smile, beautiful memories to cherish, people who make your heart happy, and dreams that turn into reality.

May this new chapter bring endless happiness, unexpected blessings, exciting adventures, and everything your heart wishes for.

Never stop shining. The world is a little brighter with you in it.

You deserve all the happiness today and always.

Happy Birthday! 💜`;
  }

  // =========================================================================
  // Initialize Canvas & Interactive Features
  // =========================================================================
  if (window.birthdayCanvas && canvasEl) {
    window.birthdayCanvas.init(canvasEl);
  }

  if (window.interactiveBirthdayFeatures) {
    window.interactiveBirthdayFeatures.init();
  }

  // =========================================================================
  // Toast Helper
  // =========================================================================
  function showToast(message, duration = 3000) {
    if (!toastEl || !toastMsgEl) return;
    toastMsgEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, duration);
  }

  // =========================================================================
  // Sound Toggle Handler
  // =========================================================================
  btnToggleSound.addEventListener('click', () => {
    if (!window.birthdayAudio) return;
    const isMuted = window.birthdayAudio.toggleMute();

    if (isMuted) {
      btnToggleSound.classList.remove('playing');
      btnToggleSound.setAttribute('title', 'Sound: Off (Click to enable audio)');
      showToast('Sound Muted 🔇');
    } else {
      btnToggleSound.classList.add('playing');
      btnToggleSound.setAttribute('title', 'Sound: On (Click to mute)');
      showToast('Music & Sound Enabled 🎶');
    }
  });

  // =========================================================================
  // Button State Management
  // =========================================================================
  function disableAllScreenButtons() {
    const btns = [
      btnOpenGift, btnMysteryContinue,
      btnMagicNext, btnConstellationContinue,
      btnLightCandles, btnCakeNext, btnBalloonsContinue,
      btnOpenLetter, btnLetterNext, btnScratchContinue,
      btnDiscoverFortune, btnFortuneContinue,
      btnRestart
    ];
    btns.forEach(btn => {
      if (btn) {
        btn.disabled = true;
        btn.style.pointerEvents = 'none';
      }
    });

    if (giftBox) giftBox.style.pointerEvents = 'none';
    if (envelopeBox) envelopeBox.style.pointerEvents = 'none';
  }

  // =========================================================================
  // Reliable Transition Event Handling
  // =========================================================================
  function waitForTransitionEnd(element, fallbackMs = 700) {
    return new Promise(resolve => {
      let resolved = false;
      const onEnd = (e) => {
        if (e.target !== element) return;
        if (!resolved) {
          resolved = true;
          element.removeEventListener('transitionend', onEnd);
          resolve();
        }
      };
      element.addEventListener('transitionend', onEnd);
      setTimeout(() => {
        if (!resolved) {
          resolved = true;
          element.removeEventListener('transitionend', onEnd);
          resolve();
        }
      }, fallbackMs);
    });
  }

  // =========================================================================
  // Sub-Scene Cinematic Transitions (Between Part A and Part B of a screen)
  // =========================================================================
  async function transitionSubScene(fromEl, toEl, onComplete) {
    if (isTransitioning || !fromEl || !toEl) return;
    isTransitioning = true;
    disableAllScreenButtons();

    fromEl.style.pointerEvents = 'none';
    fromEl.classList.add('cinematic-exit');

    await waitForTransitionEnd(fromEl, 550);
    fromEl.classList.add('hidden');
    fromEl.classList.remove('cinematic-exit');

    toEl.style.pointerEvents = 'none';
    toEl.classList.remove('hidden');
    toEl.classList.add('cinematic-enter');

    void toEl.offsetWidth; // Force reflow

    toEl.classList.remove('cinematic-enter');

    await waitForTransitionEnd(toEl, 600);
    toEl.style.pointerEvents = 'auto';
    isTransitioning = false;

    if (onComplete && typeof onComplete === 'function') {
      onComplete();
    }
  }

  // =========================================================================
  // Navigation & Cinematic Screen Transitions
  // =========================================================================
  async function goToScreen(targetScreen) {
    if (isTransitioning || targetScreen === currentScreen) return;
    isTransitioning = true;

    // Immediately disable all next/action buttons to prevent duplicate clicks
    disableAllScreenButtons();

    const fromScreenEl = document.getElementById(`screen-${currentScreen}`);
    const toScreenEl = document.getElementById(`screen-${targetScreen}`);

    // Update Progress Indicator
    progressSteps.forEach((step, idx) => {
      const stepNum = idx + 1;
      step.classList.remove('active', 'completed');
      if (stepNum === targetScreen) {
        step.classList.add('active');
      } else if (stepNum < targetScreen) {
        step.classList.add('completed');
      }
    });

    const duration = (window.configManager) ? window.configManager.getAnimationSetting('cinematicTransitionDuration', 650) : 650;

    // 1. Cinematic Exit on current screen
    fromScreenEl.style.pointerEvents = 'none';
    fromScreenEl.classList.remove('active');
    fromScreenEl.classList.add('cinematic-exit');

    await waitForTransitionEnd(fromScreenEl, duration);
    fromScreenEl.classList.remove('cinematic-exit');
    fromScreenEl.style.visibility = 'hidden';

    // 2. Cinematic Entrance on target screen
    toScreenEl.style.pointerEvents = 'none';
    toScreenEl.classList.add('cinematic-enter');
    toScreenEl.style.visibility = 'visible';

    void toScreenEl.offsetWidth; // Force reflow

    toScreenEl.classList.remove('cinematic-enter');
    toScreenEl.classList.add('active');

    await waitForTransitionEnd(toScreenEl, duration + 50);

    // 3. Complete transition: activate screen interactivity & trigger hooks
    toScreenEl.style.pointerEvents = 'auto';
    currentScreen = targetScreen;

    initScreenState(targetScreen);

    isTransitioning = false;
  }

  // =========================================================================
  // Screen Initialization Hooks
  // =========================================================================
  function initScreenState(screenNum) {
    switch (screenNum) {
      case 1:
        // Reset Screen 1 sub-scenes
        if (screen1Door) screen1Door.classList.remove('hidden');
        if (screen1Mystery) screen1Mystery.classList.add('hidden');

        giftBox.classList.remove('shaking', 'opened');
        giftBeam.classList.remove('active');
        giftBox.style.pointerEvents = 'auto';
        btnOpenGift.disabled = false;
        btnOpenGift.style.pointerEvents = 'auto';
        btnOpenGift.innerHTML = '<span>Open Your Surprise ✨</span>';
        break;

      case 2:
        // Reset Screen 2 sub-scenes
        if (screen2Magic) screen2Magic.classList.remove('hidden');
        if (screen2Constellation) screen2Constellation.classList.add('hidden');

        line1.classList.remove('visible');
        line2.classList.remove('visible');
        lineClimax.classList.remove('visible');
        btnMagicNext.classList.add('hidden');
        btnMagicNext.disabled = true;
        btnMagicNext.style.pointerEvents = 'none';

        setTimeout(() => {
          line1.classList.add('visible');
          if (window.birthdayAudio) window.birthdayAudio.playSparkleTone(523.25, window.birthdayAudio.ctx?.currentTime || 0, 0.6, 0.12);
        }, 350);

        setTimeout(() => {
          line2.classList.add('visible');
          if (window.birthdayAudio) window.birthdayAudio.playSparkleTone(659.25, window.birthdayAudio.ctx?.currentTime || 0, 0.6, 0.12);
        }, 1300);

        setTimeout(() => {
          lineClimax.classList.add('visible');
          if (window.birthdayAudio) window.birthdayAudio.playChime();
        }, 2300);

        setTimeout(() => {
          btnMagicNext.classList.remove('hidden');
          btnMagicNext.disabled = false;
          btnMagicNext.style.pointerEvents = 'auto';
        }, 3100);
        break;

      case 3:
        // Reset Screen 3 sub-scenes
        if (screen3Cake) screen3Cake.classList.remove('hidden');
        if (screen3Balloons) screen3Balloons.classList.add('hidden');

        candles.forEach(c => {
          c.classList.remove('lit');
          c.classList.add('unlit');
        });
        btnLightCandles.classList.remove('hidden');
        btnLightCandles.disabled = false;
        btnLightCandles.style.pointerEvents = 'auto';
        btnLightCandles.innerHTML = '<span>Light Up the Candles 🕯️</span>';
        cakeRevealBox.classList.add('hidden');
        btnCakeNext.disabled = false;
        btnCakeNext.style.pointerEvents = 'auto';
        break;

      case 4:
        // Reset Screen 4 sub-scenes
        if (screen4Letter) screen4Letter.classList.remove('hidden');
        if (screen4Scratch) screen4Scratch.classList.add('hidden');

        envelopeBox.classList.remove('opened');
        envelopeBox.classList.remove('hidden');
        envelopeBox.style.pointerEvents = 'auto';
        btnOpenLetter.classList.remove('hidden');
        btnOpenLetter.disabled = false;
        btnOpenLetter.style.pointerEvents = 'auto';
        expandedLetter.classList.add('hidden');
        btnLetterNext.classList.add('hidden');
        btnLetterNext.disabled = false;
        btnLetterNext.style.pointerEvents = 'auto';
        if (typewriterInstance) typewriterInstance.reset();
        break;

      case 5:
        if (window.configManager && !window.configManager.isFeatureEnabled('fortuneOrb')) {
          if (screen5Fortune) screen5Fortune.classList.add('hidden');
          if (screen5Finale) screen5Finale.classList.remove('hidden');
          startGrandFinale();
        } else {
          // Screen 5 starts on Act 5A (Fortune Generator)
          if (screen5Fortune) screen5Fortune.classList.remove('hidden');
          if (screen5Finale) screen5Finale.classList.add('hidden');

          if (btnDiscoverFortune) {
            btnDiscoverFortune.disabled = false;
            btnDiscoverFortune.style.pointerEvents = 'auto';
          }
        }
        break;
    }
  }

  // =========================================================================
  // SCREEN 1: Open Secret Door & Transition to Mystery Gifts
  // =========================================================================
  function handleOpenGift() {
    if (isTransitioning || giftBox.classList.contains('opened') || btnOpenGift.disabled) return;

    btnOpenGift.disabled = true;
    btnOpenGift.style.pointerEvents = 'none';
    giftBox.style.pointerEvents = 'none';
    btnOpenGift.innerHTML = '<span>Unwrapping Magic... ✨</span>';

    const openDelay = (window.configManager) ? window.configManager.getAnimationSetting('giftOpeningDelay', 600) : 600;

    // 1. Shake gift box
    giftBox.classList.add('shaking');
    if (window.birthdayAudio) window.birthdayAudio.playGiftOpen();

    // 2. Open lid, burst light beam and particles
    setTimeout(() => {
      giftBox.classList.remove('shaking');
      giftBox.classList.add('opened');
      giftBeam.classList.add('active');

      const rect = giftBox.getBoundingClientRect();
      const originX = rect.left + rect.width / 2;
      const originY = rect.top + rect.height / 3;

      if (window.birthdayCanvas) {
        window.birthdayCanvas.createBoxBurst(originX, originY);
      }

      const mysteryEnabled = !window.configManager || window.configManager.isFeatureEnabled('mysteryGifts');

      // 3. Cinematic transition to Choose Your Mystery Gift or directly to Screen 2
      setTimeout(() => {
        if (mysteryEnabled) {
          transitionSubScene(screen1Door, screen1Mystery);
        } else {
          goToScreen(2);
        }
      }, 1100);

    }, openDelay);
  }

  btnOpenGift.addEventListener('click', handleOpenGift);
  giftBox.addEventListener('click', handleOpenGift);

  btnMysteryContinue.addEventListener('click', () => {
    btnMysteryContinue.disabled = true;
    btnMysteryContinue.style.pointerEvents = 'none';
    if (window.birthdayAudio) window.birthdayAudio.playButtonClick();
    goToScreen(2);
  });

  // =========================================================================
  // SCREEN 2: The Magic Begins & Connect the Stars
  // =========================================================================
  btnMagicNext.addEventListener('click', () => {
    btnMagicNext.disabled = true;
    btnMagicNext.style.pointerEvents = 'none';
    if (window.birthdayAudio) window.birthdayAudio.playButtonClick();

    const constellationEnabled = !window.configManager || window.configManager.isFeatureEnabled('constellation');
    if (constellationEnabled) {
      transitionSubScene(screen2Magic, screen2Constellation, () => {
        if (window.interactiveBirthdayFeatures) {
          window.interactiveBirthdayFeatures.resizeConstellationCanvas();
        }
      });
    } else {
      goToScreen(3);
    }
  });

  btnConstellationContinue.addEventListener('click', () => {
    btnConstellationContinue.disabled = true;
    btnConstellationContinue.style.pointerEvents = 'none';
    if (window.birthdayAudio) window.birthdayAudio.playButtonClick();
    goToScreen(3);
  });

  // =========================================================================
  // SCREEN 3: Cake Candle Lighting & Floating Wish Balloons
  // =========================================================================
  function handleLightCandles() {
    if (btnLightCandles.disabled) return;
    btnLightCandles.disabled = true;
    btnLightCandles.style.pointerEvents = 'none';
    btnLightCandles.innerHTML = '<span>Lighting the Magic... ✨</span>';

    const candleElements = Array.from(candles);
    const delayStep = (window.configManager) ? window.configManager.getAnimationSetting('candleLightingDelay', 340) : 340;
    const confettiCount = (window.configManager) ? window.configManager.getAnimationSetting('confettiIntensity', 140) : 140;

    candleElements.forEach((candle, index) => {
      setTimeout(() => {
        candle.classList.remove('unlit');
        candle.classList.add('lit');

        if (window.birthdayAudio) {
          window.birthdayAudio.playCandleLight(index);
        }

        // Once last candle is lit
        if (index === candleElements.length - 1) {
          setTimeout(() => {
            if (window.birthdayCanvas) {
              window.birthdayCanvas.launchConfetti(confettiCount);
            }
            if (window.birthdayAudio) {
              window.birthdayAudio.playConfetti();
            }

            btnLightCandles.classList.add('hidden');
            cakeRevealBox.classList.remove('hidden');
            cakeRevealBox.classList.add('animate-pop');
          }, 450);
        }
      }, index * delayStep);
    });
  }

  btnLightCandles.addEventListener('click', handleLightCandles);

  btnCakeNext.addEventListener('click', () => {
    btnCakeNext.disabled = true;
    btnCakeNext.style.pointerEvents = 'none';
    if (window.birthdayAudio) window.birthdayAudio.playButtonClick();

    const balloonsEnabled = !window.configManager || window.configManager.isFeatureEnabled('wishBalloons');
    if (balloonsEnabled) {
      transitionSubScene(screen3Cake, screen3Balloons);
    } else {
      goToScreen(4);
    }
  });

  btnBalloonsContinue.addEventListener('click', () => {
    btnBalloonsContinue.disabled = true;
    btnBalloonsContinue.style.pointerEvents = 'none';
    if (window.birthdayAudio) window.birthdayAudio.playButtonClick();
    goToScreen(4);
  });

  // =========================================================================
  // SCREEN 4: Envelope & Typewriter Letter & Scratch to Reveal
  // =========================================================================
  function handleOpenLetter() {
    if (envelopeBox.classList.contains('opened')) return;

    btnOpenLetter.disabled = true;
    envelopeBox.classList.add('opened');

    if (window.birthdayAudio) {
      window.birthdayAudio.playEnvelopeOpen();
    }

    setTimeout(() => {
      envelopeBox.classList.add('hidden');
      btnOpenLetter.classList.add('hidden');
      expandedLetter.classList.remove('hidden');

      typewriterInstance = new window.BirthdayTypewriter(
        letterContent,
        getLetterText(),
        () => {
          btnLetterNext.classList.remove('hidden');
          btnLetterNext.disabled = false;
          btnLetterNext.style.pointerEvents = 'auto';
          if (window.birthdayAudio) window.birthdayAudio.playChime();
        }
      );

      typewriterInstance.start();
    }, 700);
  }

  btnOpenLetter.addEventListener('click', handleOpenLetter);
  envelopeBox.addEventListener('click', handleOpenLetter);

  btnSkipTyping.addEventListener('click', () => {
    if (typewriterInstance) {
      typewriterInstance.skip();
    }
  });

  btnLetterNext.addEventListener('click', () => {
    btnLetterNext.disabled = true;
    btnLetterNext.style.pointerEvents = 'none';
    if (window.birthdayAudio) window.birthdayAudio.playButtonClick();

    const scratchEnabled = !window.configManager || window.configManager.isFeatureEnabled('scratchCard');
    if (scratchEnabled) {
      transitionSubScene(screen4Letter, screen4Scratch, () => {
        if (window.interactiveBirthdayFeatures) {
          window.interactiveBirthdayFeatures.initScratchFoil();
        }
      });
    } else {
      goToScreen(5);
    }
  });

  btnScratchContinue.addEventListener('click', () => {
    btnScratchContinue.disabled = true;
    btnScratchContinue.style.pointerEvents = 'none';
    if (window.birthdayAudio) window.birthdayAudio.playButtonClick();
    goToScreen(5);
  });

  // =========================================================================
  // SCREEN 5: Birthday Fortune Generator & Grand Finale
  // =========================================================================
  function startGrandFinale() {
    if (window.birthdayCanvas && (!window.configManager || window.configManager.isFeatureEnabled('fireworks'))) {
      window.birthdayCanvas.startFireworks();
    }
    createFinaleFloaters();
    btnRestart.disabled = false;
    btnRestart.style.pointerEvents = 'auto';
    btnShare.disabled = false;
    btnShare.style.pointerEvents = 'auto';
    if (window.birthdayAudio) {
      window.birthdayAudio.playChime();
    }
  }

  btnFortuneContinue.addEventListener('click', () => {
    btnFortuneContinue.disabled = true;
    btnFortuneContinue.style.pointerEvents = 'none';
    if (window.birthdayAudio) window.birthdayAudio.playButtonClick();

    // Transition from Fortune Generator to The Grand Finale within Screen 5
    transitionSubScene(screen5Fortune, screen5Finale, () => {
      startGrandFinale();
    });
  });

  function createFinaleFloaters() {
    if (!finaleFloaters) return;
    finaleFloaters.innerHTML = '';

    const emojis = ['💜', '🎈', '✨', '💖', '⭐', '🎈'];
    const count = 16;

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'floating-element';
      el.textContent = emojis[i % emojis.length];

      const left = Math.random() * 95;
      const duration = 6 + Math.random() * 6;
      const delay = Math.random() * 5;
      const size = 1.2 + Math.random() * 1.4;

      el.style.left = `${left}%`;
      el.style.animationDuration = `${duration}s`;
      el.style.animationDelay = `${delay}s`;
      el.style.fontSize = `${size}rem`;

      finaleFloaters.appendChild(el);
    }
  }

  // Restart Experience (Full Master Reset)
  btnRestart.addEventListener('click', () => {
    btnRestart.disabled = true;
    btnRestart.style.pointerEvents = 'none';
    isTransitioning = false;
    if (window.birthdayAudio) window.birthdayAudio.playButtonClick();

    // Clear fireworks and celebrations
    if (window.birthdayCanvas) {
      window.birthdayCanvas.clearCelebrations();
    }
    if (finaleFloaters) {
      finaleFloaters.innerHTML = '';
    }

    // Reset all 5 interactive features state
    if (window.interactiveBirthdayFeatures) {
      window.interactiveBirthdayFeatures.resetAll();
    }

    goToScreen(1);
    showToast('Starting the magic again! ✨');
  });

  // Share Experience
  btnShare.addEventListener('click', async () => {
    if (window.birthdayAudio) window.birthdayAudio.playButtonClick();

    const recipient = (window.configManager && typeof window.configManager.getRecipientName === 'function')
      ? window.configManager.getRecipientName()
      : 'Special Someone';
    const currentUrl = window.location.href;
    const shareData = {
      title: `A Little Birthday Magic for ${recipient} 🎂✨`,
      text: `A magical birthday celebration surprise for ${recipient}! Open your surprise 💜`,
      url: currentUrl
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        showToast('Shared with love! 💌');
      } catch (err) {
        if (err.name !== 'AbortError') {
          copyUrlFallback(currentUrl);
        }
      }
    } else {
      copyUrlFallback(currentUrl);
    }
  });

  function copyUrlFallback(url) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url)
        .then(() => {
          showToast('Surprise link copied to clipboard! 💌');
        })
        .catch(() => {
          fallbackExecCopy(url);
        });
    } else {
      fallbackExecCopy(url);
    }
  }

  function fallbackExecCopy(url) {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast('Surprise link copied to clipboard! 💌');
    } catch (e) {
      showToast('Share this link: ' + url);
    }
  }

  // Keyboard accessibility
  document.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      if (document.activeElement === giftBox) {
        e.preventDefault();
        handleOpenGift();
      } else if (document.activeElement === envelopeBox) {
        e.preventDefault();
        handleOpenLetter();
      }
    }
  });

});
