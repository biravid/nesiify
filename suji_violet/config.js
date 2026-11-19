/**
 * ============================================================================
 * A LITTLE BIRTHDAY MAGIC - CENTRAL CUSTOMER CONFIGURATION FILE
 * ============================================================================
 * 
 * This file is the SINGLE SOURCE OF TRUTH for customizing this birthday website.
 * The developer can customize the entire experience for different customers
 * simply by editing the settings below and adding media files to the assets/ folder.
 * 
 * No HTML, CSS, or core JavaScript modifications are needed for normal customization.
 */

const BIRTHDAY_CONFIG = {
  // ==========================================================================
  // A. WEBSITE SETTINGS
  // ==========================================================================
  settings: {
    // Browser tab title
    title: "A Little Birthday Magic ✨",

    // SEO & Meta description
    description: "An interactive, magical birthday celebration experience made with love.",

    // Name of the birthday person (Used across screens, greetings & letter)
    recipientName: "Special Someone",

    // Optional age (e.g. 21, 25, 30 or leave empty "" to omit age mentions)
    recipientAge: "",

    // Default visual theme: "violet" | "sapphire" | "rose" | "emerald"
    theme: "violet",

    // Website language code
    language: "en"
  },

  // ==========================================================================
  // B. BIRTHDAY INFORMATION & HEADINGS
  // ==========================================================================
  birthdayInfo: {
    mainHeading: "A Little Birthday Magic",
    subtitle: "Some moments deserve a little magic.",
    personalGreeting: "Wishing you a celebration as radiant and wonderful as you are.",
    finalMessage: "Your day. Your happiness. Your magic.",
    personalSignature: "Forever celebrating you,",
    senderName: "With All My Love & Warmest Wishes"
  },

  // ==========================================================================
  // C. SCREEN CONTENT CONFIGURATION
  // Headings, subtitles, descriptions, and button labels for each screen
  // ==========================================================================
  screens: {
    // Screen 1: The Secret Door & Mystery Gifts
    screen1: {
      pretitle: "Something special is waiting for you...",
      heading: "A Little Birthday Magic",
      openGiftButton: "Open Your Surprise ✨",
      mysteryPretitle: "A special gift just for you...",
      mysteryHeading: "Choose Your Mystery Gift 🎁",
      mysterySubtitle: "Three magical gifts await you. Choose the one your heart is drawn to...",
      mysteryBoxes: [
        { id: "amethyst", name: "Royal Amethyst", label: "Box of Wonder" },
        { id: "starlight", name: "Starlight Gold", label: "Box of Joy" },
        { id: "celestial", name: "Celestial Twilight", label: "Box of Serenity" }
      ],
      continueButton: "Enter The Magic ✨"
    },

    // Screen 2: The Magic Begins & Connect the Stars
    screen2: {
      anticipationLines: [
        "Some days are special...",
        "Some moments are unforgettable...",
        "Today is one of those rare, shining days..."
      ],
      anticipationClimax: "Because today is {name}'s day! 💜",
      nextButton: "Tell Me More ✨",
      constellationPretitle: "Celestial Birthday Starlight...",
      constellationHeading: "Connect the Stars ✨",
      constellationSubtitle: "Drag or tap across the glowing stars to weave your birthday constellation.",
      constellationAutoButton: "Auto-Connect ✦",
      constellationBannerTitle: "Constellation of Joy ✦",
      constellationBannerMessage: "Your life deserves to shine as brightly as these stars.",
      continueButton: "On to the Cake 🎂"
    },

    // Screen 3: The Big Birthday Reveal (Cake & Wish Balloons)
    screen3: {
      candleButton: "Light Up the Candles 🕯️",
      revealTitle: "HAPPY BIRTHDAY, {NAME}! 🎂",
      revealSubtitle: "Today is all about celebrating {name}.",
      cakeNextButton: "Pop Your Wish Balloons 🎈",
      balloonsPretitle: "Wishes Floating in the Air...",
      balloonsHeading: "Floating Wish Balloons 🎈",
      balloonsSubtitle: "Tap or click each balloon to reveal a unique birthday wish for your year ahead!",
      balloonsCounterText: "Balloons Popped: {count} / {total}",
      balloonsCompleteText: "All 5 Birthday Wishes Unlocked! 🌟",
      continueButton: "To the Heart 💌"
    },

    // Screen 4: A Message From the Heart (Letter & Scratch Card)
    screen4: {
      pretitle: "A little message, just for you...",
      openLetterButton: "Open Your Letter 💌",
      letterCrestTitle: "From the Heart",
      skipTypingButton: "Skip ⚡",
      letterHeading: "A Message From the Heart",
      letterNextButton: "Scratch Your Blessing ✨",
      scratchPretitle: "Hidden Under Golden Stardust...",
      scratchHeading: "Scratch to Reveal ✨",
      scratchSubtitle: "Use your finger or mouse to scratch away the golden foil!",
      scratchFallbackButton: "Reveal Blessing 🪄",
      scratchCompleteText: "Blessing Fully Revealed! 🌟",
      continueButton: "Discover Your Fortune 🔮"
    },

    // Screen 5: Birthday Fortune Generator & Grand Finale
    screen5: {
      fortunePretitle: "Celestial Birthday Wisdom...",
      fortuneHeading: "Birthday Fortune Generator 🔮",
      fortuneSubtitle: "Gaze into the celestial orb to discover what the universe holds for you...",
      fortuneTriggerButton: "Discover Your Birthday Blessing 🔮",
      fortuneContinueButton: "Enter The Grand Finale 🎆",
      finaleTitle: "MAKE A WISH, {NAME}! ✨",
      finaleSubtitle: "May all the beautiful things you dream of find their way to you.",
      finaleClimax: "Your day. Your happiness. Your magic, {name}! 💜",
      restartButton: "Celebrate Again 🎉",
      shareButton: "Share This Surprise 💌"
    }
  },

  // ==========================================================================
  // D. QUOTES & MESSAGES CONFIGURATION
  // Dynamic message arrays. Add, remove, or edit quotes anytime.
  // ==========================================================================
  quotes: {
    // Screen 1 welcome messages
    welcomeQuotes: [
      "Something special is waiting for you...",
      "A quiet moment of magic created just for your special day.",
      "The universe has aligned a sweet celebration for you.",
      "Step inside and unwrap the magic crafted for your birthday."
    ],

    // Screen 2 anticipation / poetic lines
    magicQuotes: [
      "Some days bring quiet happiness.",
      "Some moments become cherished memories.",
      "And some days deserve to be celebrated forever.",
      "Today is one of those special days.",
      "Because today is all about celebrating you."
    ],

    // Screen 3 birthday reveal subtitles
    birthdayWishes: [
      "May your day be filled with warm smiles, joyful laughter, and unexpected delights.",
      "May every wish you whisper today take flight into beautiful reality.",
      "You bring so much light into the world; may it all return to you today.",
      "Here is to celebrating another year of your remarkable journey.",
      "May the year ahead be your brightest, healthiest, and most fulfilling chapter yet."
    ],

    // Screen 4 emotional letter paragraphs (assembled into the typewriter letter)
    letterParagraphs: [
      "May your life always be filled with reasons to smile, beautiful memories to cherish, people who make your heart happy, and dreams that turn into reality.",
      "May this new chapter bring endless happiness, unexpected blessings, exciting adventures, and everything your heart has quietly wished for.",
      "Never stop shining your unique light. The world is a whole lot brighter and kinder simply because you are in it.",
      "Your strength, your gentle spirit, and your genuine warmth leave an imprint on everyone around you.",
      "You deserve all the happiness today, tomorrow, and throughout all the beautiful years ahead."
    ],

    // Screen 4 scratch card hidden blessings
    scratchCardMessages: [
      "May this upcoming year bring extraordinary breakthroughs, quiet peace, joyful reunions, and dreams unfolding even more beautifully than you imagined. Happy Birthday! 💜",
      "Behind every golden hour lies a new beginning. May this year shower you with serendipity, courage, and unconditional joy.",
      "May good health, loyal companions, and bountiful opportunities walk beside you every single day of this new age.",
      "You are on the threshold of your most inspiring year yet. Trust in the timing of your life and savor every sweet moment."
    ],

    // Screen 1 mystery gift random reveal blessings
    mysteryGiftMessages: [
      "May unexpected blessings, heartfelt joy, and exciting adventures meet you at every single step this year!",
      "A year of vibrant health, boundless energy, and unstoppable confidence in all you set out to achieve!",
      "May peace fill your thoughts, happiness fill your heart, and success crown all your endeavors!",
      "You are destined for meaningful milestones and unforgettable celebrations this year. Keep moving forward!",
      "May every door you knock on open wide, and every path you walk lead to happiness and serenity!"
    ],

    // Screen 3 floating wish balloons (popped sequentially/randomly)
    balloonWishes: [
      "May you always find peace in the quiet moments and joy in the loud ones.",
      "May success meet you at every corner and gratitude guide your steps.",
      "May your heart remain brave, tender, and open to life's wonders.",
      "May you be surrounded by people who lift you higher and love you deeper.",
      "May this year be your happiest, brightest, and most magical chapter yet!"
    ],

    // Screen 5 crystal fortune orb blessings
    fortuneOrbMessages: [
      "The stars forecast a year of profound creative energy, unexpected travel, and cherished new friendships.",
      "A long-awaited dream is quietly aligning to come true in ways that will exceed your expectations.",
      "Your resilience will blossom into triumphs that inspire everyone fortunate enough to know you.",
      "Abundant prosperity, peace of mind, and radiant health are preparing to enter your life this year.",
      "An unexpected opportunity will soon arrive, opening doors to a chapter filled with fulfillment and laughter.",
      "The love and kindness you generously share will return to you tenfold in the months ahead."
    ],

    // Screen 5 finale wishes (floating toasts & finale greetings)
    finalWishes: [
      "Happy Birthday! May your year ahead be truly extraordinary! 🌟",
      "May all your dreams sparkle into reality this year! 💜",
      "Cheers to you, your journey, and all the magic yet to come! 🥂",
      "May health, love, and boundless laughter accompany you always! 🎂",
      "Never forget how truly special, valued, and loved you are! ✨"
    ]
  },

  // ==========================================================================
  // E. IMAGE CONFIGURATION
  // Empty strings are intentional placeholders; the site falls back to elegant
  // CSS 3D illustrations automatically. When files are added, specify their relative paths.
  // ==========================================================================
  images: {
    common: {
      logo: "",          // e.g. "assets/images/common/logo.png"
      background: "",    // e.g. "assets/images/common/bg.jpg"
      profile: ""        // e.g. "assets/images/common/profile.jpg"
    },

    gift: {
      closedGift: "",    // e.g. "assets/images/gift/closed-box.png"
      openedGift: ""     // e.g. "assets/images/gift/opened-box.png"
    },

    magic: {
      butterfly: "",     // e.g. "assets/images/magic/butterfly.png"
      background: ""     // e.g. "assets/images/magic/magic-bg.jpg"
    },

    birthday: {
      cake: "",          // e.g. "assets/images/birthday/cake.png"
      candles: "",       // e.g. "assets/images/birthday/candles.png"
      balloons: ""       // e.g. "assets/images/birthday/balloons.png"
    },

    letter: {
      envelope: "",      // e.g. "assets/images/letter/envelope.png"
      waxSeal: "",       // e.g. "assets/images/letter/seal.png"
      paperBackground: ""// e.g. "assets/images/letter/parchment.jpg"
    },

    memories: [
      "",                // e.g. "assets/images/memories/memory-1.jpg"
      "",                // e.g. "assets/images/memories/memory-2.jpg"
      ""                 // e.g. "assets/images/memories/memory-3.jpg"
    ],

    interactive: {
      mysteryGift1: "",  // e.g. "assets/images/interactive/gift-1.png"
      mysteryGift2: "",  // e.g. "assets/images/interactive/gift-2.png"
      mysteryGift3: "",  // e.g. "assets/images/interactive/gift-3.png"
      fortuneOrb: "",    // e.g. "assets/images/interactive/orb.png"
      scratchCard: ""    // e.g. "assets/images/interactive/scratch-bg.jpg"
    },

    finale: {
      background: "",    // e.g. "assets/images/finale/finale-bg.jpg"
      mainImage: ""      // e.g. "assets/images/finale/celebrate.png"
    }
  },

  // ==========================================================================
  // F. MUSIC & SOUND CONFIGURATION
  // Put MP3 files in assets/audio/ and enter their path here.
  // Procedural Web Audio API sound effects and music box arpeggios are used if empty!
  // ==========================================================================
  music: {
    backgroundMusic: "",     // e.g. "assets/audio/background.mp3"
    birthdaySong: "",        // e.g. "assets/audio/birthday-song.mp3"
    celebrationSound: "",    // e.g. "assets/audio/celebration.mp3"
    enableBackgroundMusic: true,
    enableSoundEffects: true,
    autoplay: false          // Respects browser autoplay policy (starts on first user interaction)
  },

  // ==========================================================================
  // G. FEATURE TOGGLE CONTROLS (ENABLE / DISABLE)
  // Disable any feature without breaking navigation or layout
  // ==========================================================================
  features: {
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
    photoMemories: false     // Set to true when customer images are placed in assets/images/memories/
  },

  // ==========================================================================
  // H. ANIMATION & TIMING SETTINGS
  // Fine-tune timing and particle density
  // ==========================================================================
  animations: {
    cinematicTransitionDuration: 650, // ms for screen fade and zoom
    giftOpeningDelay: 600,             // ms before box opens
    letterAnimationSpeed: 24,          // ms per character for typewriter
    typewriterSpeed: 24,               // ms per letter typed
    candleLightingDelay: 340,          // ms between each candle lighting
    confettiIntensity: 140,            // number of confetti particles
    fireworksDuration: 18000,          // duration of grand finale fireworks (ms)
    floatingParticles: {
      enabled: true,
      count: 45,
      speed: 1.0,
      sparkleChance: 0.15
    }
  }
};

// Expose globally for both browser and Node verification test harnesses
if (typeof window !== "undefined") {
  window.BIRTHDAY_CONFIG = BIRTHDAY_CONFIG;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = BIRTHDAY_CONFIG;
}
