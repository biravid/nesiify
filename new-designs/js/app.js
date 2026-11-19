/**
 * Nesiify Birthday Universe — Main Application Entry
 * Initializes sound, canvas atmospheric background, theme switcher, and scene controller.
 */

import { AtmosphericCanvas } from "./canvas-effects.js";
import { sound } from "./sound.js";
import { SceneController } from "./scene-controller.js";

document.addEventListener("DOMContentLoaded", () => {
  // Mobile 100vh dynamic fix for mobile browser URL bars
  const setViewportHeight = () => {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty("--vh", `${vh}px`);
  };
  setViewportHeight();
  window.addEventListener("resize", setViewportHeight);

  // Initialize Atmospheric Starfield Canvas
  const atmosphericCanvas = new AtmosphericCanvas("bg-canvas");

  // Initialize Scene Controller
  const controller = new SceneController();

  // ==========================================
  // THEME SYSTEM MANAGEMENT
  // ==========================================
  const themes = [
    { id: "midnight-rose", name: "Midnight Rose", icon: "🌹", primary: "#E8C98A", secondary: "#F3A6B8" },
    { id: "cosmic-birthday", name: "Cosmic Birthday", icon: "🌌", primary: "#38BDF8", secondary: "#C084FC" },
    { id: "golden-memories", name: "Golden Memories", icon: "🥂", primary: "#E8C98A", secondary: "#D4AF37" }
  ];

  let currentThemeIdx = 0;
  const themeBtn = document.getElementById("theme-toggle-btn");
  const themeLabel = document.getElementById("theme-label-text");
  const themeIcon = document.getElementById("theme-icon");

  const applyTheme = (theme) => {
    document.body.setAttribute("data-theme", theme.id);
    if (themeLabel) themeLabel.textContent = theme.name;
    if (themeIcon) themeIcon.textContent = theme.icon;
    if (atmosphericCanvas) atmosphericCanvas.setThemeColors(theme.primary, theme.secondary);
  };

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      sound.playChime(600);
      currentThemeIdx = (currentThemeIdx + 1) % themes.length;
      applyTheme(themes[currentThemeIdx]);
    });
  }

  // ==========================================
  // AUDIO CONTROLS (Mute / Unmute & Indicator)
  // ==========================================
  const audioBtn = document.getElementById("audio-toggle-btn");
  const audioText = document.getElementById("audio-status-text");

  const updateAudioUI = (isMuted) => {
    if (audioBtn) {
      if (isMuted) {
        audioBtn.classList.remove("audio-playing");
        if (audioText) audioText.textContent = "Muted";
      } else {
        audioBtn.classList.add("audio-playing");
        if (audioText) audioText.textContent = "Sound";
      }
    }
  };

  if (audioBtn) {
    audioBtn.addEventListener("click", () => {
      const isMuted = sound.toggleMute();
      updateAudioUI(isMuted);
    });
  }

  window.addEventListener("sound:mute-toggled", (e) => {
    updateAudioUI(e.detail.isMuted);
  });

  window.addEventListener("sound:music-state", (e) => {
    if (e.detail.playing && !sound.isMuted) {
      audioBtn?.classList.add("audio-playing");
    } else {
      audioBtn?.classList.remove("audio-playing");
    }
  });

  // Touch Swipe Support for mobile story navigation
  let touchStartX = 0;
  let touchStartY = 0;
  const stage = document.getElementById("scene-stage");

  if (stage) {
    stage.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    stage.addEventListener("touchend", (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const dx = touchEndX - touchStartX;
      const dy = touchEndY - touchStartY;

      // Ensure horizontal swipe is dominant and significant
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        // Disallow swipe forward on scene 2 if locked
        if (dx < 0 && controller.currentScene === 2 && !controller.state.passwordUnlocked) {
          return;
        }
        if (dx < 0) {
          // Swipe Left -> Next
          controller.goToScene(controller.currentScene + 1);
        } else {
          // Swipe Right -> Prev
          controller.goToScene(controller.currentScene - 1);
        }
      }
    }, { passive: true });
  }

  console.log("Nesiify Birthday Universe initialized successfully ✨");
});
