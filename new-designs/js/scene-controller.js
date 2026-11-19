/**
 * Nesiify Birthday Universe — Scene Controller & State Machine
 * Orchestrates all 20 cinematic scenes, transitions, and user interactions.
 */

import { experienceConfig } from "./config.js";
import { sound } from "./sound.js";
import { Celebration } from "./canvas-effects.js";

export class SceneController {
  constructor() {
    this.currentScene = 1;
    this.totalScenes = 20;
    this.isTransitioning = false;
    this.config = experienceConfig;

    // Session State
    this.state = {
      passwordUnlocked: false,
      thingIndex: 0,
      quizIndex: 0,
      quizScore: 0,
      cakeBlown: false,
      giftOpened: false,
      openedLetters: new Set(),
      musicPlaying: false,
      voicePlaying: false
    };

    this.initElements();
    this.initProgressBar();
    this.bindGlobalEvents();
    this.initCountdown();
    this.renderDynamicContent();
    this.updateSceneUI(1, false);
  }

  initElements() {
    this.scenes = document.querySelectorAll(".scene");
    this.stage = document.getElementById("scene-stage");
    this.progressBar = document.getElementById("story-progress-bar");
    this.brandBadge = document.getElementById("brand-badge");
    this.scenePicker = document.getElementById("scene-select-picker");
    this.modal = document.getElementById("envelope-modal");

    // Populate drawer select
    if (this.scenePicker) {
      this.scenePicker.innerHTML = "";
      for (let i = 1; i <= this.totalScenes; i++) {
        const opt = document.createElement("option");
        opt.value = i;
        const pad = i < 10 ? `0${i}` : `${i}`;
        opt.textContent = `Scene ${pad} / 20`;
        this.scenePicker.appendChild(opt);
      }
      this.scenePicker.addEventListener("change", (e) => {
        this.goToScene(parseInt(e.target.value, 10));
      });
    }

    // Prev / Next drawer buttons
    const btnPrev = document.getElementById("drawer-prev-scene");
    const btnNext = document.getElementById("drawer-next-scene");
    if (btnPrev) btnPrev.addEventListener("click", () => this.goToScene(this.currentScene - 1));
    if (btnNext) btnNext.addEventListener("click", () => this.goToScene(this.currentScene + 1));
  }

  initProgressBar() {
    if (!this.progressBar) return;
    this.progressBar.innerHTML = "";
    for (let i = 1; i <= this.totalScenes; i++) {
      const seg = document.createElement("div");
      seg.className = "progress-segment";
      seg.dataset.index = i;
      const fill = document.createElement("div");
      fill.className = "progress-segment-fill";
      seg.appendChild(fill);
      this.progressBar.appendChild(seg);
    }
  }

  updateProgressBar(sceneNum) {
    if (!this.progressBar) return;
    const segments = this.progressBar.querySelectorAll(".progress-segment");
    segments.forEach((seg, idx) => {
      const num = idx + 1;
      seg.classList.remove("active", "completed");
      if (num < sceneNum) {
        seg.classList.add("completed");
      } else if (num === sceneNum) {
        seg.classList.add("active");
      }
    });

    // Hide progress bar on Scene 01 for minimal mystery
    if (sceneNum === 1) {
      this.progressBar.classList.remove("visible");
      this.brandBadge.classList.remove("visible");
    } else {
      this.progressBar.classList.add("visible");
      this.brandBadge.classList.add("visible");
    }
  }

  goToScene(targetScene, animate = true) {
    if (targetScene < 1 || targetScene > this.totalScenes) return;
    if (this.isTransitioning) return;
    if (targetScene === this.currentScene && animate) return;

    sound.playWhoosh();
    this.isTransitioning = true;

    const currentElem = document.getElementById(`scene-${this.pad(this.currentScene)}`);
    const nextElem = document.getElementById(`scene-${this.pad(targetScene)}`);

    if (window.gsap && animate && currentElem && nextElem) {
      // Outgoing transition
      gsap.to(currentElem, {
        opacity: 0,
        y: -15,
        duration: 0.35,
        ease: "power2.inOut",
        onComplete: () => {
          currentElem.classList.remove("active");
          currentElem.style.display = "none";
          this.activateSceneElement(nextElem, targetScene);
        }
      });
    } else {
      if (currentElem) {
        currentElem.classList.remove("active");
        currentElem.style.display = "none";
      }
      this.activateSceneElement(nextElem, targetScene);
    }
  }

  activateSceneElement(nextElem, targetScene) {
    if (!nextElem) return;
    this.currentScene = targetScene;
    nextElem.style.display = "flex";
    nextElem.classList.add("active");
    nextElem.scrollTop = 0;

    this.updateProgressBar(targetScene);
    if (this.scenePicker) this.scenePicker.value = targetScene;

    if (window.gsap) {
      gsap.fromTo(
        nextElem,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
          onComplete: () => {
            this.isTransitioning = false;
            this.onSceneActivated(targetScene);
          }
        }
      );
    } else {
      nextElem.style.opacity = "1";
      this.isTransitioning = false;
      this.onSceneActivated(targetScene);
    }
  }

  updateSceneUI(sceneNum, animate = true) {
    this.goToScene(sceneNum, animate);
  }

  pad(num) {
    return num < 10 ? `0${num}` : `${num}`;
  }

  // Lifecycle hook called when a scene becomes active
  onSceneActivated(sceneNum) {
    switch (sceneNum) {
      case 2:
        // Focus first PIN digit
        const firstDigit = document.querySelector(".pin-digit");
        if (firstDigit) firstDigit.focus();
        break;

      case 3:
        // Trigger sequential cinematic reveal typography
        this.playCinematicRevealSequence();
        break;

      case 6:
        // Ready shutter button
        break;

      case 10:
        this.renderThingCard();
        break;

      case 11:
        this.renderQuizQuestion();
        break;

      case 13:
        // Highlight turntable
        break;

      case 15:
        // Ready cake
        break;

      case 18:
        // Ready gift
        break;
    }
  }

  // ==========================================
  // SCENE 03 — CINEMATIC REVEAL SEQUENCE
  // ==========================================
  playCinematicRevealSequence() {
    const l1 = document.getElementById("rev-line-1");
    const l2 = document.getElementById("rev-line-2");
    const l3 = document.getElementById("rev-line-3");
    const l4 = document.getElementById("rev-line-4");

    if (window.gsap) {
      const tl = gsap.timeline({
        onComplete: () => {
          setTimeout(() => {
            this.goToScene(4);
          }, 2400);
        }
      });

      tl.to(l1, { opacity: 1, filter: "blur(0px)", y: 0, duration: 1.0, ease: "power2.out" })
        .to(l2, { opacity: 1, filter: "blur(0px)", y: 0, duration: 1.0, ease: "power2.out" }, "+=0.6")
        .to(l3, { opacity: 1, filter: "blur(0px)", y: 0, duration: 1.0, ease: "power2.out" }, "+=0.6")
        .to(l4, { opacity: 1, filter: "blur(0px)", y: 0, scale: 1.05, duration: 1.2, ease: "back.out(1.4)" }, "+=0.8");
    } else {
      setTimeout(() => { this.goToScene(4); }, 4000);
    }
  }

  // ==========================================
  // SCENE 05 — COUNTDOWN TIMER
  // ==========================================
  initCountdown() {
    const targetDate = new Date(this.config.birthdayDate).getTime();

    const updateTimer = () => {
      const now = Date.now();
      const diff = targetDate - now;

      const dElem = document.getElementById("cnt-days");
      const hElem = document.getElementById("cnt-hours");
      const mElem = document.getElementById("cnt-minutes");
      const sElem = document.getElementById("cnt-seconds");
      const statusElem = document.getElementById("countdown-status-phrase");

      if (diff <= 0) {
        // Birthday is here or passed
        if (dElem) dElem.textContent = "00";
        if (hElem) hElem.textContent = "00";
        if (mElem) mElem.textContent = "00";
        if (sElem) sElem.textContent = "00";
        if (statusElem) statusElem.textContent = "TODAY IS YOUR DAY ✨";
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      if (dElem) dElem.textContent = days < 10 ? `0${days}` : days;
      if (hElem) hElem.textContent = hours < 10 ? `0${hours}` : hours;
      if (mElem) mElem.textContent = minutes < 10 ? `0${minutes}` : minutes;
      if (sElem) sElem.textContent = seconds < 10 ? `0${seconds}` : seconds;
    };

    updateTimer();
    setInterval(updateTimer, 1000);
  }

  // ==========================================
  // SCENE 10 — 10 LITTLE THINGS CARDS
  // ==========================================
  renderThingCard() {
    const items = this.config.thingsILove;
    const current = items[this.state.thingIndex];
    if (!current) return;

    const counterElem = document.getElementById("thing-counter-display");
    const watermarkElem = document.getElementById("thing-watermark");
    const titleElem = document.getElementById("thing-title-display");
    const descElem = document.getElementById("thing-desc-display");
    const cardElem = document.getElementById("thing-current-card");
    const actionLabel = document.getElementById("thing-action-label");
    const prevBtn = document.getElementById("btn-prev-thing");

    if (counterElem) counterElem.textContent = `${current.number} / 10`;
    if (watermarkElem) watermarkElem.textContent = current.number;
    if (titleElem) titleElem.textContent = current.title;
    if (descElem) descElem.textContent = current.text;

    if (prevBtn) {
      prevBtn.style.visibility = this.state.thingIndex === 0 ? "hidden" : "visible";
    }

    if (actionLabel) {
      actionLabel.textContent = this.state.thingIndex === items.length - 1 ? "TAKE MINI QUIZ →" : "NEXT REASON →";
    }

    // Card flip / entrance animation
    if (window.gsap && cardElem) {
      gsap.fromTo(cardElem, { rotateY: -15, opacity: 0.6, scale: 0.96 }, { rotateY: 0, opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" });
    }
  }

  // ==========================================
  // SCENE 11 — MINI QUIZ
  // ==========================================
  renderQuizQuestion() {
    const questions = this.config.quiz;
    const q = questions[this.state.quizIndex];
    if (!q) return;

    const qText = document.getElementById("quiz-question-display");
    const progText = document.getElementById("quiz-progress-text");
    const optContainer = document.getElementById("quiz-options-container");
    const feedbackBox = document.getElementById("quiz-feedback-display");
    const nextBtn = document.getElementById("btn-next-quiz");

    if (qText) qText.textContent = q.question;
    if (progText) progText.textContent = `Question ${this.state.quizIndex + 1} of ${questions.length}`;
    if (feedbackBox) {
      feedbackBox.textContent = "";
      feedbackBox.className = "quiz-feedback-box";
    }
    if (nextBtn) nextBtn.style.display = "none";

    if (optContainer) {
      optContainer.innerHTML = "";
      q.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.className = "quiz-option-btn";
        btn.innerHTML = `
          <span style="font-weight:700; color:var(--accent-gold); width:20px;">${String.fromCharCode(65 + idx)}</span>
          <span style="flex:1;">${optText}</span>
        `;
        btn.addEventListener("click", () => this.handleQuizSelection(idx, q));
        optContainer.appendChild(btn);
      });
    }
  }

  handleQuizSelection(selectedIndex, question) {
    const isCorrect = selectedIndex === question.correctIndex;
    const optContainer = document.getElementById("quiz-options-container");
    const feedbackBox = document.getElementById("quiz-feedback-display");
    const nextBtn = document.getElementById("btn-next-quiz");

    const optionButtons = optContainer.querySelectorAll(".quiz-option-btn");
    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === question.correctIndex) {
        btn.classList.add("correct");
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add("wrong");
      }
    });

    if (isCorrect) {
      this.state.quizScore++;
      sound.playSparkle();
      if (feedbackBox) {
        feedbackBox.textContent = question.feedbackCorrect;
        feedbackBox.classList.add("correct");
      }
    } else {
      sound.playBuzz();
      if (feedbackBox) {
        feedbackBox.textContent = question.feedbackWrong;
        feedbackBox.classList.add("wrong");
      }
    }

    if (nextBtn) {
      nextBtn.style.display = "flex";
      const isLast = this.state.quizIndex === this.config.quiz.length - 1;
      nextBtn.querySelector("span").textContent = isLast ? "SEE SCORE & SECRET →" : "NEXT QUESTION →";
    }
  }

  // ==========================================
  // DYNAMIC CONTENT RENDERING (Open When & Waveform)
  // ==========================================
  renderDynamicContent() {
    // Render Open-When Envelopes
    const openWhenGrid = document.getElementById("open-when-container");
    if (openWhenGrid) {
      openWhenGrid.innerHTML = "";
      this.config.openWhenLetters.forEach((item) => {
        const card = document.createElement("div");
        card.className = "envelope-mini-card";
        card.dataset.id = item.id;
        card.innerHTML = `
          <div style="font-size:1.6rem;">💌</div>
          <div class="envelope-mini-title">${item.label}</div>
        `;
        card.addEventListener("click", () => this.openEnvelopeModal(item, card));
        openWhenGrid.appendChild(card);
      });
    }

    // Render Voice Waveform Bars
    const waveform = document.getElementById("voice-waveform");
    if (waveform) {
      waveform.innerHTML = "";
      for (let i = 0; i < 24; i++) {
        const bar = document.createElement("div");
        bar.className = "waveform-bar";
        const h = 12 + Math.sin(i * 0.4) * 18 + Math.random() * 8;
        bar.style.height = `${Math.max(6, Math.min(42, h))}px`;
        waveform.appendChild(bar);
      }
    }
  }

  openEnvelopeModal(item, cardElem) {
    sound.playChime(650);
    this.state.openedLetters.add(item.id);
    if (cardElem) cardElem.classList.add("opened");

    const modalTitle = document.getElementById("modal-letter-title");
    const modalBody = document.getElementById("modal-letter-body");
    const modalTag = document.getElementById("modal-tag-label");

    if (modalTitle) modalTitle.textContent = item.label;
    if (modalBody) modalBody.textContent = `“${item.message}”`;
    if (modalTag) modalTag.textContent = "Keepsake Letter";

    if (this.modal) {
      this.modal.classList.add("active");
      this.modal.setAttribute("aria-hidden", "false");
    }
  }

  closeModal() {
    if (this.modal) {
      this.modal.classList.remove("active");
      this.modal.setAttribute("aria-hidden", "true");
    }
  }

  // ==========================================
  // GLOBAL INTERACTIONS & BUTTONS
  // ==========================================
  bindGlobalEvents() {
    // Scene 01 — Enter Universe
    const btnEnter = document.getElementById("btn-enter-universe");
    if (btnEnter) {
      btnEnter.addEventListener("click", () => {
        sound.playUnlock();
        this.goToScene(2);
      });
    }

    // Scene 02 — PIN Input
    const pinInputs = document.querySelectorAll(".pin-digit");
    pinInputs.forEach((input, index) => {
      input.addEventListener("input", (e) => {
        if (e.target.value.length === 1) {
          sound.playChime(440 + index * 80);
          if (index < pinInputs.length - 1) {
            pinInputs[index + 1].focus();
          } else {
            this.verifyPassword();
          }
        }
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !e.target.value && index > 0) {
          pinInputs[index - 1].focus();
        }
      });
    });

    const btnSubmitPass = document.getElementById("btn-submit-password");
    if (btnSubmitPass) {
      btnSubmitPass.addEventListener("click", () => this.verifyPassword());
    }

    // Scene 04 — Hero Next
    const btnHeroNext = document.getElementById("btn-hero-next");
    if (btnHeroNext) btnHeroNext.addEventListener("click", () => this.goToScene(5));

    // Scene 05 — Countdown Next
    const btnCountNext = document.getElementById("btn-countdown-next");
    if (btnCountNext) btnCountNext.addEventListener("click", () => this.goToScene(6));

    // Scene 06 — Shutter Trigger
    const btnShutter = document.getElementById("btn-trigger-shutter");
    if (btnShutter) {
      btnShutter.addEventListener("click", () => {
        const flash = document.getElementById("shutter-flash");
        sound.playWhoosh();
        if (flash) {
          flash.classList.add("flash-active");
          setTimeout(() => {
            flash.classList.remove("flash-active");
            this.goToScene(7);
          }, 450);
        } else {
          this.goToScene(7);
        }
      });
    }

    // Memories Next
    const btnMem1 = document.getElementById("btn-memory1-next");
    if (btnMem1) btnMem1.addEventListener("click", () => this.goToScene(8));

    const btnMem2 = document.getElementById("btn-memory2-next");
    if (btnMem2) btnMem2.addEventListener("click", () => this.goToScene(9));

    const btnMem3 = document.getElementById("btn-memory3-next");
    if (btnMem3) btnMem3.addEventListener("click", () => this.goToScene(10));

    // Scene 10 — Things I Love Next / Prev
    const btnNextThing = document.getElementById("btn-next-thing");
    if (btnNextThing) {
      btnNextThing.addEventListener("click", () => {
        sound.playChime(500 + this.state.thingIndex * 40);
        if (this.state.thingIndex < this.config.thingsILove.length - 1) {
          this.state.thingIndex++;
          this.renderThingCard();
        } else {
          this.goToScene(11);
        }
      });
    }

    const btnPrevThing = document.getElementById("btn-prev-thing");
    if (btnPrevThing) {
      btnPrevThing.addEventListener("click", () => {
        if (this.state.thingIndex > 0) {
          sound.playChime(400);
          this.state.thingIndex--;
          this.renderThingCard();
        }
      });
    }

    // Scene 11 — Quiz Next
    const btnNextQuiz = document.getElementById("btn-next-quiz");
    if (btnNextQuiz) {
      btnNextQuiz.addEventListener("click", () => {
        if (this.state.quizIndex < this.config.quiz.length - 1) {
          this.state.quizIndex++;
          this.renderQuizQuestion();
        } else {
          this.goToScene(12);
        }
      });
    }

    // Scene 12 — Wax Envelope
    const waxTrigger = document.getElementById("wax-envelope-trigger");
    const btnOpenWax = document.getElementById("btn-open-wax");
    const handleWaxOpen = () => {
      sound.playSparkle();
      const item = {
        label: this.config.secretMessage.heading,
        message: this.config.secretMessage.letter
      };
      this.openEnvelopeModal(item);
      setTimeout(() => {
        // Change button to proceed
        if (btnOpenWax) {
          btnOpenWax.querySelector("span").textContent = "PROCEED TO OUR SONG 🎵 →";
          btnOpenWax.onclick = () => this.goToScene(13);
        }
      }, 500);
    };

    if (waxTrigger) waxTrigger.addEventListener("click", handleWaxOpen);
    if (btnOpenWax) btnOpenWax.addEventListener("click", handleWaxOpen);

    // Scene 13 — Music Player
    const btnPlaySong = document.getElementById("btn-play-song");
    const vinylDisc = document.getElementById("vinyl-disc-elem");
    const songLabel = document.getElementById("play-song-label");
    const visualizerBars = document.querySelectorAll(".visualizer-bar");
    let visualizerFrame = null;

    const animateVisualizer = () => {
      if (sound.ambientPlaying) {
        visualizerBars.forEach((bar, i) => {
          const h = 4 + Math.abs(Math.sin(Date.now() * 0.008 + i * 1.2)) * 18 + Math.random() * 6;
          bar.style.height = `${Math.max(4, Math.min(28, h))}px`;
        });
        visualizerFrame = requestAnimationFrame(animateVisualizer);
      } else {
        visualizerBars.forEach((bar) => (bar.style.height = "4px"));
        if (visualizerFrame) cancelAnimationFrame(visualizerFrame);
      }
    };

    if (btnPlaySong) {
      btnPlaySong.addEventListener("click", () => {
        const isPlaying = sound.toggleMusicPlayback(this.config.song.audioUrl);
        if (isPlaying) {
          if (vinylDisc) vinylDisc.classList.remove("paused");
          if (songLabel) songLabel.textContent = "❚❚ PAUSE MELODY";
          sound.playChime(700);
          animateVisualizer();
        } else {
          if (vinylDisc) vinylDisc.classList.add("paused");
          if (songLabel) songLabel.textContent = "▶ PLAY OUR MELODY";
          animateVisualizer();
        }
      });
    }

    const btnSongNext = document.getElementById("btn-song-next");
    if (btnSongNext) btnSongNext.addEventListener("click", () => this.goToScene(14));

    // Scene 14 — Voice Message
    const btnPlayVoice = document.getElementById("btn-play-voice");
    const voiceCard = document.getElementById("voice-note-card");
    const transcriptBox = document.getElementById("voice-transcript-box");
    const voiceLabel = document.getElementById("voice-btn-label");
    const voiceNote = document.getElementById("voice-status-note");
    let voiceFrame = null;

    const animateVoiceWaveform = () => {
      const voiceBars = document.querySelectorAll("#voice-waveform .waveform-bar");
      if (this.state.voicePlaying) {
        voiceBars.forEach((bar, i) => {
          const h = 6 + Math.abs(Math.sin(Date.now() * 0.01 + i * 0.8)) * 28 + Math.random() * 6;
          bar.style.height = `${Math.max(6, Math.min(42, h))}px`;
        });
        voiceFrame = requestAnimationFrame(animateVoiceWaveform);
      } else {
        if (voiceFrame) cancelAnimationFrame(voiceFrame);
      }
    };

    if (btnPlayVoice) {
      btnPlayVoice.addEventListener("click", () => {
        this.state.voicePlaying = true;
        sound.playUnlock();
        if (voiceCard) voiceCard.classList.add("voice-playing");
        if (voiceLabel) voiceLabel.textContent = "PLAYING VOICE...";
        if (transcriptBox) transcriptBox.style.display = "block";
        if (voiceNote) voiceNote.textContent = "“Okay… now you know what I couldn't type. ❤️”";
        animateVoiceWaveform();
        setTimeout(() => {
          this.state.voicePlaying = false;
          if (voiceLabel) voiceLabel.textContent = "REPLAY VOICE";
        }, 5500);
      });
    }

    const btnVoiceNext = document.getElementById("btn-voice-next");
    if (btnVoiceNext) btnVoiceNext.addEventListener("click", () => this.goToScene(15));

    // Scene 15 — Birthday Cake Blowout (Tap & Hold interaction)
    const btnBlow = document.getElementById("btn-blow-candles");
    const progressBar = document.getElementById("blow-progress-bar");
    let blowHoldTimer = null;
    let holdProgress = 0;

    const startBlowHold = (e) => {
      e.preventDefault();
      if (this.state.cakeBlown) return;
      holdProgress = 0;

      blowHoldTimer = setInterval(() => {
        holdProgress += 10;
        if (progressBar) progressBar.style.width = `${holdProgress}%`;
        if (holdProgress >= 100) {
          clearInterval(blowHoldTimer);
          blowHoldTimer = null;
          this.extinguishCandles();
        }
      }, 80);
    };

    const cancelBlowHold = () => {
      if (blowHoldTimer) {
        clearInterval(blowHoldTimer);
        blowHoldTimer = null;
        if (progressBar) progressBar.style.width = "0%";
      }
    };

    if (btnBlow) {
      btnBlow.addEventListener("mousedown", startBlowHold);
      btnBlow.addEventListener("mouseup", cancelBlowHold);
      btnBlow.addEventListener("mouseleave", cancelBlowHold);

      btnBlow.addEventListener("touchstart", startBlowHold, { passive: false });
      btnBlow.addEventListener("touchend", cancelBlowHold);

      // Simple click as accessible fallback
      btnBlow.addEventListener("click", () => {
        if (!this.state.cakeBlown) {
          this.extinguishCandles();
        }
      });
    }

    const btnCakeNext = document.getElementById("btn-cake-next");
    if (btnCakeNext) btnCakeNext.addEventListener("click", () => this.goToScene(16));

    // Scene 16 — Open When Next
    const btnOpenWhenNext = document.getElementById("btn-open-when-next");
    if (btnOpenWhenNext) btnOpenWhenNext.addEventListener("click", () => this.goToScene(17));

    // Scene 17 — Love Letter Next
    const btnLetterNext = document.getElementById("btn-letter-next");
    if (btnLetterNext) btnLetterNext.addEventListener("click", () => this.goToScene(18));

    // Scene 18 — Final Gift Box
    const giftBox = document.getElementById("gift-box-elem");
    const btnOpenGift = document.getElementById("btn-open-gift");
    const giftNext = document.getElementById("btn-gift-next");
    const giftRevealContent = document.getElementById("gift-reveal-content");
    const giftLid = document.getElementById("gift-lid");

    const handleOpenGift = () => {
      if (this.state.giftOpened) return;
      this.state.giftOpened = true;

      sound.playGiftBurst();
      Celebration.fireGoldenCelebration();
      Celebration.fireSideCannons();

      if (giftLid) giftLid.classList.add("lid-pop");
      if (giftBox) giftBox.style.display = "none";
      if (giftRevealContent) giftRevealContent.style.display = "block";
      if (btnOpenGift) btnOpenGift.style.display = "none";
      if (giftNext) giftNext.style.display = "flex";
    };

    if (giftBox) giftBox.addEventListener("click", handleOpenGift);
    if (btnOpenGift) btnOpenGift.addEventListener("click", handleOpenGift);
    if (giftNext) giftNext.addEventListener("click", () => this.goToScene(19));

    // Scene 19 — Final Reveal Next
    const btnFinalNext = document.getElementById("btn-final-next");
    if (btnFinalNext) btnFinalNext.addEventListener("click", () => this.goToScene(20));

    // Scene 20 — Ending & Relive
    const btnRelive = document.getElementById("btn-relive-universe");
    if (btnRelive) {
      btnRelive.addEventListener("click", () => {
        sound.playUnlock();
        this.goToScene(1);
      });
    }

    // WhatsApp Reply button
    const btnSendReply = document.getElementById("btn-send-reply");
    if (btnSendReply) {
      btnSendReply.addEventListener("click", () => {
        const text = document.getElementById("reply-message-text")?.value.trim();
        const phone = this.config.ending.whatsappSenderNumber;
        const msg = encodeURIComponent(text || "Thank you for the most magical birthday surprise Arjun! ❤️");
        window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
      });
    }

    // Modal Close button
    const btnCloseModal = document.getElementById("btn-close-modal");
    if (btnCloseModal) btnCloseModal.addEventListener("click", () => this.closeModal());
    if (this.modal) {
      this.modal.addEventListener("click", (e) => {
        if (e.target === this.modal) this.closeModal();
      });
    }

    // Keyboard Arrow navigation for testing & accessibility
    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") this.goToScene(this.currentScene + 1);
      if (e.key === "ArrowLeft") this.goToScene(this.currentScene - 1);
    });
  }

  // Password verification logic
  verifyPassword() {
    const inputs = document.querySelectorAll(".pin-digit");
    let entered = "";
    inputs.forEach((inp) => (entered += inp.value));

    const feedback = document.getElementById("password-feedback");
    const container = document.getElementById("pin-container");

    if (entered === this.config.secretPassword) {
      sound.playUnlock();
      this.state.passwordUnlocked = true;
      if (feedback) {
        feedback.textContent = "Okay… you’re in. ✨";
        feedback.className = "password-feedback success";
      }
      setTimeout(() => {
        this.goToScene(3);
      }, 700);
    } else {
      sound.playBuzz();
      if (container) {
        container.classList.add("shake-error");
        setTimeout(() => container.classList.remove("shake-error"), 500);
      }
      if (feedback) {
        feedback.textContent = "Hmm… think about us again 👀";
        feedback.className = "password-feedback error";
      }
      inputs.forEach((inp) => (inp.value = ""));
      if (inputs[0]) inputs[0].focus();
    }
  }

  // Blow out birthday candles
  extinguishCandles() {
    this.state.cakeBlown = true;
    sound.playBlow();

    // Extinguish candle flames with animation
    const flames = document.querySelectorAll(".flame-element");
    flames.forEach((flame) => {
      flame.style.opacity = "0";
      flame.style.transform = "scale(0.2)";
    });

    // Darken screen briefly, then explode into celebration
    setTimeout(() => {
      sound.playSparkle();
      Celebration.fireGoldenCelebration();
      Celebration.fireSideCannons();

      const stage = document.getElementById("cake-stage");
      Celebration.spawnFloatingBalloons(stage);

      const headline = document.getElementById("cake-headline");
      const instruction = document.getElementById("cake-instruction");
      const btnBlow = document.getElementById("btn-blow-candles");
      const btnCakeNext = document.getElementById("btn-cake-next");

      if (headline) headline.innerHTML = "<span class='text-gradient'>YOUR WISH IS ON ITS WAY ✨</span>";
      if (instruction) instruction.textContent = "May every secret prayer whispered into the flame come true.";
      if (btnBlow) btnBlow.style.display = "none";
      if (btnCakeNext) btnCakeNext.style.display = "flex";
    }, 400);
  }
}
