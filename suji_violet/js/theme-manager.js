/**
 * Developer-Controlled Theme Detector & Palette Synchronizer
 * Automatically detects the theme stylesheet referenced in index.html:
 *   - css/themes/violet.css   (Royal Violet - Default)
 *   - css/themes/sapphire.css (Midnight Sapphire)
 *   - css/themes/rose.css     (Rose Champagne)
 *   - css/themes/emerald.css  (Emerald Enchantment)
 *
 * Responsibilities:
 * - Detects active theme directly from the developer's <link> tag
 * - Initializes Canvas effects (particles, stardust, confetti, fireworks) to match
 * - Exposes getThemeData() for interactive elements (constellation, scratch card foil)
 * - Zero visitor-facing controls, zero localStorage, zero runtime switching UI
 */

(function () {
  'use strict';

  const DEFAULT_THEME = 'violet';

  const THEMES = {
    violet: {
      id: 'violet',
      name: 'Royal Violet',
      cssPath: 'css/themes/violet.css',
      primary: '#7C3AED',
      deepSurface: '#240B45',
      secondary: '#C4B5FD',
      lightSurface: '#E9D5FF',
      accent: '#F5D78E',
      white: '#FFFFFF',
      text: '#FFFFFF',
      confettiPalette: ['#7C3AED', '#C4B5FD', '#E9D5FF', '#F5D78E', '#FFFFFF', '#A855F7', '#D8B4FE', '#FDE047'],
      fireworksPalette: ['#7C3AED', '#C4B5FD', '#F5D78E', '#FFFFFF', '#E9D5FF', '#A855F7']
    },
    sapphire: {
      id: 'sapphire',
      name: 'Midnight Sapphire',
      cssPath: 'css/themes/sapphire.css',
      primary: '#168AAD',
      deepSurface: '#0B3550',
      secondary: '#A9E7F5',
      lightSurface: '#D9F5FA',
      accent: '#FFD98E',
      white: '#FFFFFF',
      text: '#F4FBFF',
      confettiPalette: ['#168AAD', '#A9E7F5', '#D9F5FA', '#FFD98E', '#FFFFFF', '#34A0A4', '#52B69A', '#FEE440'],
      fireworksPalette: ['#168AAD', '#A9E7F5', '#FFD98E', '#F4FBFF', '#34A0A4', '#52B69A']
    },
    rose: {
      id: 'rose',
      name: 'Rose Champagne',
      cssPath: 'css/themes/rose.css',
      primary: '#C45B83',
      deepSurface: '#54213D',
      secondary: '#F4B7CE',
      lightSurface: '#FCE4ED',
      accent: '#F7DCA5',
      white: '#FFFFFF',
      text: '#FFF8FA',
      confettiPalette: ['#C45B83', '#F4B7CE', '#FCE4ED', '#F7DCA5', '#FFFFFF', '#D96E96', '#FB7185', '#FDE047'],
      fireworksPalette: ['#C45B83', '#F4B7CE', '#F7DCA5', '#FFF8FA', '#D96E96', '#FB7185']
    },
    emerald: {
      id: 'emerald',
      name: 'Emerald Enchantment',
      cssPath: 'css/themes/emerald.css',
      primary: '#2F8F70',
      deepSurface: '#123D32',
      secondary: '#B6E5C8',
      lightSurface: '#DDF4E5',
      accent: '#E8C878',
      white: '#FFFFFF',
      text: '#F4FFF8',
      confettiPalette: ['#2F8F70', '#B6E5C8', '#DDF4E5', '#E8C878', '#FFFFFF', '#3CA784', '#6EE7B7', '#FDE047'],
      fireworksPalette: ['#2F8F70', '#B6E5C8', '#E8C878', '#F4FFF8', '#3CA784', '#6EE7B7']
    }
  };

  class DeveloperThemeManager {
    constructor() {
      this.currentTheme = this.detectActiveTheme();
      this.themeData = THEMES[this.currentTheme] || THEMES[DEFAULT_THEME];
    }

    detectActiveTheme() {
      // 1. Primary: Read from configManager / BIRTHDAY_CONFIG
      if (window.configManager && typeof window.configManager.getSetting === 'function') {
        const cfgTheme = (window.configManager.getSetting('theme') || '').toLowerCase();
        if (THEMES[cfgTheme]) return cfgTheme;
      }
      if (typeof window !== 'undefined' && window.BIRTHDAY_CONFIG && window.BIRTHDAY_CONFIG.settings) {
        const cfgTheme = (window.BIRTHDAY_CONFIG.settings.theme || '').toLowerCase();
        if (THEMES[cfgTheme]) return cfgTheme;
      }

      // 2. Fallback: Find theme link tag in document head
      const themeLink = document.querySelector('link[href*="themes/"]') || document.getElementById('theme-stylesheet');
      if (themeLink) {
        const href = (themeLink.getAttribute('href') || '').toLowerCase();
        if (href.includes('sapphire')) return 'sapphire';
        if (href.includes('rose')) return 'rose';
        if (href.includes('emerald')) return 'emerald';
        if (href.includes('violet')) return 'violet';
      }
      return DEFAULT_THEME;
    }

    applyThemeId(themeId) {
      if (!THEMES[themeId]) themeId = DEFAULT_THEME;
      this.currentTheme = themeId;
      this.themeData = THEMES[themeId];

      // Update link tag in head
      let themeLink = document.getElementById('theme-stylesheet') || document.querySelector('link[href*="themes/"]');
      const expectedHref = `css/themes/${themeId}.css`;
      if (themeLink) {
        if (themeLink.getAttribute('href') !== expectedHref) {
          themeLink.setAttribute('href', expectedHref);
        }
      }

      // Set data-theme on <html>
      document.documentElement.setAttribute('data-theme', themeId);

      // Synchronize Canvas engine palette
      this.syncCanvasPalette();
    }

    init() {
      this.currentTheme = this.detectActiveTheme();
      this.themeData = THEMES[this.currentTheme] || THEMES[DEFAULT_THEME];

      // Set data-theme on <html> for CSS selector alignment
      document.documentElement.setAttribute('data-theme', this.currentTheme);

      // Synchronize Canvas engine palette
      this.syncCanvasPalette();
    }

    syncCanvasPalette() {
      if (window.birthdayCanvas && typeof window.birthdayCanvas.setThemePalette === 'function') {
        window.birthdayCanvas.setThemePalette(this.currentTheme, this.themeData);
      }
    }

    getThemeData() {
      return this.themeData;
    }
  }

  // Instantiate and expose globally
  window.themeManager = new DeveloperThemeManager();

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.themeManager.init());
  } else {
    window.themeManager.init();
  }

  // Also hook after window load to ensure canvas instance is synchronized
  window.addEventListener('load', () => {
    if (window.themeManager) {
      window.themeManager.syncCanvasPalette();
    }
  });
})();
