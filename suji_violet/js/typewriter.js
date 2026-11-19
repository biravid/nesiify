/**
 * Typewriter Effect Controller for Screen 4
 * Delivers the universal birthday message with emotional pacing,
 * paragraph formatting, audio ticks, and instant skip capability.
 */

class BirthdayTypewriter {
  constructor(targetElement, fullMessage, onComplete, speed = null) {
    this.target = targetElement;
    this.message = fullMessage;
    this.onComplete = onComplete;
    this.isTyping = false;
    this.isDone = false;
    this.timeoutId = null;
    this.currentIndex = 0;
    const cfgSpeed = (window.configManager && typeof window.configManager.getAnimationSetting === 'function')
      ? window.configManager.getAnimationSetting('typewriterSpeed', 24)
      : 24;
    this.speed = (speed !== null && typeof speed === 'number') ? speed : cfgSpeed;
  }

  start() {
    this.reset();
    this.isTyping = true;
    this.typeNextChar();
  }

  typeNextChar() {
    if (!this.isTyping) return;

    if (this.currentIndex >= this.message.length) {
      this.finish();
      return;
    }

    const char = this.message[this.currentIndex];
    this.currentIndex++;

    // Format newlines as break / paragraphs
    this.renderCurrentText();

    // Occasional soft audio tick (every few characters to avoid audio spam)
    if (this.currentIndex % 3 === 0 && char !== ' ' && char !== '\n') {
      if (window.birthdayAudio) {
        window.birthdayAudio.playTypewriterTick();
      }
    }

    // Pacing variations for natural emotion
    let delay = this.speed;
    if (char === '.' || char === '!' || char === '?') {
      delay = 320; // dramatic pause after sentences
    } else if (char === ',') {
      delay = 140; // brief pause after commas
    } else if (char === '\n') {
      delay = 250; // pause on new paragraph
    }

    this.timeoutId = setTimeout(() => this.typeNextChar(), delay);
  }

  renderCurrentText() {
    const raw = this.message.slice(0, this.currentIndex);
    // Convert newlines to formatted paragraphs
    const paragraphs = raw.split('\n\n');
    let html = '';

    paragraphs.forEach((p, index) => {
      if (p.trim().length > 0) {
        // Last line gets special highlight styling
        const isLastParagraph = index === paragraphs.length - 1 && raw.includes('Happy Birthday! 💜');
        const extraClass = isLastParagraph ? 'letter-signature' : '';
        html += `<p class="letter-paragraph ${extraClass}">${p.replace(/\n/g, '<br>')}</p>`;
      }
    });

    if (this.isTyping && !this.isDone) {
      html += '<span class="typewriter-cursor">|</span>';
    }

    this.target.innerHTML = html;
  }

  skip() {
    if (this.isDone) return;
    this.isTyping = false;
    clearTimeout(this.timeoutId);
    this.currentIndex = this.message.length;
    this.renderCurrentText();
    this.finish();
  }

  finish() {
    this.isTyping = false;
    this.isDone = true;
    clearTimeout(this.timeoutId);
    this.renderCurrentText();

    // Remove cursor
    const cursor = this.target.querySelector('.typewriter-cursor');
    if (cursor) cursor.remove();

    if (this.onComplete && typeof this.onComplete === 'function') {
      this.onComplete();
    }
  }

  reset() {
    this.isTyping = false;
    this.isDone = false;
    clearTimeout(this.timeoutId);
    this.currentIndex = 0;
    if (this.target) {
      this.target.innerHTML = '';
    }
  }
}

window.BirthdayTypewriter = BirthdayTypewriter;
