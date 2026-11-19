/**
 * Nesiify Birthday Universe — Reusable Experience Configuration
 * Designed to be customized for every customer while preserving the 20-scene architecture.
 */

// Dynamically compute demo birthday: 2 days, 14 hours ahead for realistic live countdown
const demoBirthday = new Date(Date.now() + (2 * 24 * 60 * 60 * 1000) + (14 * 60 * 60 * 1000) + (32 * 60 * 1000));

export const experienceConfig = {
  // Core Info
  recipientName: "Ananya",
  recipientNickname: "Anu",
  senderName: "Arjun",
  relationship: "Girlfriend",
  birthdayDate: demoBirthday.toISOString(),
  secretPassword: "143",
  passwordHint: "You know this one. ❤️ (Hint: 3 digits of love)",

  // Theme Settings ('midnight-rose' | 'cosmic-birthday' | 'golden-memories')
  defaultTheme: "midnight-rose",

  // Audio Configuration
  song: {
    title: "Until I Found You",
    artist: "Stephen Sanchez",
    coverImage: "assets/images/vinyl.jpg",
    // Can be an external mp3 URL or null (fallback to high-fidelity ambient synth)
    audioUrl: null,
    quote: "Every love song made sense the day I met you."
  },

  voiceMessage: {
    title: "A Voice Note for Midnight",
    duration: "0:42",
    audioUrl: null, // synthesized waveform + warm audio narration
    transcript: "Hey Anu... I know I'm usually bad with words, but today I wanted you to hear this directly: you have changed my life in ways I never thought possible. Happy Birthday, my love.",
    note: "Listen closely ❤️"
  },

  // Scene 04 — Hero Photo
  hero: {
    image: "assets/images/hero.jpg",
    headline: "Happy Birthday, Ananya",
    tagline: "Someone really wanted to make today unforgettable.",
    subtext: "Scroll or tap to begin the journey"
  },

  // Scene 07-09 — Memories
  memories: [
    {
      id: "memory-1",
      tag: "THE BEGINNING",
      title: "First Day in College",
      date: "September 14, 2021",
      location: "Campus Amphitheatre",
      image: "assets/images/memory1.jpg",
      caption: "I still remember this day because it was the first time you laughed at my terrible jokes. The whole crowded room faded away, and all I could see was your smile."
    },
    {
      id: "memory-2",
      tag: "THAT ONE UNFORGETTABLE DAY",
      title: "The Ooty Road Trip",
      date: "December 28, 2022",
      location: "Nilgiri Hills, Sunrise Point",
      image: "assets/images/memory2.jpg",
      caption: "Freezing winds, hot cardamom tea in paper cups, and your hair dancing across your face. We barely took any photos because we were too busy living every second."
    },
    {
      id: "memory-3",
      tag: "ALL THE LITTLE MOMENTS",
      title: "The Unplanned Memories",
      date: "2023 – Forever",
      location: "Everywhere With You",
      images: [
        {
          src: "assets/images/memory3a.jpg",
          caption: "Late night ice-cream runs"
        },
        {
          src: "assets/images/memory3b.jpg",
          caption: "Walking through Bangalore rain"
        },
        {
          src: "assets/images/memory3c.jpg",
          caption: "Endless laughing over nothing"
        }
      ],
      closingText: "And I’d choose every single one all over again."
    }
  ],

  // Scene 10 — 10 Things I Love About You
  thingsILove: [
    {
      number: "01",
      title: "Your genuine laugh",
      text: "The unguarded, crinkle-eyed laugh you do when something is genuinely hilarious."
    },
    {
      number: "02",
      title: "Excitement over tiny things",
      text: "How you gasp when you see a golden retriever or when your favorite dessert arrives."
    },
    {
      number: "03",
      title: "Making ordinary days special",
      text: "A simple grocery run or sitting in traffic turns into an adventure when you're there."
    },
    {
      number: "04",
      title: "Your midnight thoughts",
      text: "The random 1:00 AM questions about the universe, philosophy, or which dog breed we’d adopt first."
    },
    {
      number: "05",
      title: "Your fierce loyalty",
      text: "The fierce, unconditional way you love and stand by the people in your circle."
    },
    {
      number: "06",
      title: "Quiet confidence",
      text: "How you walk into any room with grace without having to prove a thing to anyone."
    },
    {
      number: "07",
      title: "Your terrible car karaoke",
      text: "You don't know half the lyrics, but you sing them with 100% passion anyway."
    },
    {
      number: "08",
      title: "How you remember details",
      text: "You remember things I mentioned once in passing six months ago. That’s your superpower."
    },
    {
      number: "09",
      title: "Your soothing warmth",
      text: "On days when the entire world feels overwhelming, one hug from you resets everything."
    },
    {
      number: "10",
      title: "And honestly…",
      text: "Just the rare, beautiful, completely irreplaceable human you are. Just being YOU."
    }
  ],

  // Scene 11 — Mini Quiz
  quiz: [
    {
      id: "q1",
      question: "Where was our very first awkward conversation?",
      options: [
        "Behind the college library stacks",
        "Waiting in line for iced coffee",
        "At the annual sports day bleachers"
      ],
      correctIndex: 0,
      feedbackCorrect: "YOU KNOW US TOO WELL 😭❤️ You pretended to look for a book!",
      feedbackWrong: "Nice try 😂 Think back to the third-floor library fiction section!"
    },
    {
      id: "q2",
      question: "Who took longer to get ready for our first formal dinner?",
      options: [
        "Arjun (spending 40 minutes on his hair)",
        "Ananya (changing outfits 5 times)",
        "Both were secretly 15 minutes late"
      ],
      correctIndex: 1,
      feedbackCorrect: "Spot on! 😂 You changed three dresses before deciding on the black one.",
      feedbackWrong: "Haha! You know it was you trying on half your wardrobe! 👀"
    },
    {
      id: "q3",
      question: "What is our undisputed emergency comfort food?",
      options: [
        "Midnight cheese maggi & chai",
        "Wood-fired pepperoni pizza",
        "Dark chocolate gelato"
      ],
      correctIndex: 0,
      feedbackCorrect: "100% CORRECT! Double tastemaker, extra cheese, always. 🍜✨",
      feedbackWrong: "Almost, but nothing beats that midnight cheese maggi! 🧀"
    }
  ],

  // Scene 12 — Secret Wax Letter
  secretMessage: {
    previewText: "You found a secret.",
    buttonText: "BREAK WAX SEAL",
    heading: "To My Favorite Person",
    letter: "If I could give you one thing today, it would be the ability to see yourself the way I see you: completely luminous, infinitely capable, and so deeply cherished."
  },

  // Scene 15 — Birthday Cake
  cake: {
    heading: "Make a Wish",
    candlesCount: 3,
    buttonText: "BLOW THE CANDLES ✨",
    blowHint: "Tap & hold or press blow to extinguish",
    wishSuccessText: "YOUR WISH IS ON ITS WAY ✨",
    subtext: "May every dream you whispered into that flame come true."
  },

  // Scene 16 — Open When Envelopes
  openWhenLetters: [
    {
      id: "miss-me",
      label: "Open when you miss me",
      icon: "heart",
      color: "rose",
      message: "Close your eyes for three seconds and take a deep breath. Wherever I am right now, I am thinking about your smile. Call me or send me a single dot '.', and I will answer."
    },
    {
      id: "need-smile",
      label: "Open when you need a smile",
      icon: "smile",
      color: "gold",
      message: "Remember that time we tried to bake brownies and forgot the sugar? Or when you tripped over completely flat ground and tried to pretend you were dancing? You are adorable."
    },
    {
      id: "day-hard",
      label: "Open when today feels hard",
      icon: "shield",
      color: "wine",
      message: "Bad days are just 24 hours, Anu. You have survived 100% of your hardest days before this. Put down your phone, drink some water, and remember that I believe in you even when you forget to."
    },
    {
      id: "need-motivation",
      label: "Open when you need motivation",
      icon: "zap",
      color: "gold",
      message: "You are the smartest, most driven person in the room. Don't shrink yourself for anyone. Go claim what's yours today. I am your biggest cheerleader in the front row."
    },
    {
      id: "need-hug",
      label: "Open when you need a hug",
      icon: "coffee",
      color: "rose",
      message: "Wrap your arms around yourself and squeeze tight. Consider that a raincheck for the warmest, tightest, longest hug waiting for you the second I see you."
    },
    {
      id: "just-because",
      label: "Open just because",
      icon: "sparkles",
      color: "champagne",
      message: "No reason at all. Just wanted to remind you that in a world of billions of people, you are my absolute favorite human. Thank you for existing."
    }
  ],

  // Scene 17 — The Long Love Letter
  letter: {
    heading: "A letter I couldn't fit into a WhatsApp message",
    buttonText: "OPEN MY LETTER 💌",
    salutation: "Dearest Ananya,",
    paragraphs: [
      "There are things that text messages are simply too small to hold. As your birthday approached, I kept trying to find the right words to sum up what this past year with you has meant to me, and every time, words felt like an understatement.",
      "You bring a quiet magic into every space you step into. When life gets chaotic or noisy, having you in my corner feels like finding harbor in a storm. You make me want to be better, kinder, and bolder.",
      "Watching you chase your dreams, laugh with your whole heart, and navigate the world with so much poise has been the greatest privilege. I hope today you feel even a fraction of the happiness you continuously pour into everyone around you.",
      "Happy 24th Birthday, my love. Here's to another year of late-night drives, shared playlists, inside jokes that make zero sense to anyone else, and building a universe together."
    ],
    signoff: "Forever yours,",
    senderSignature: "Arjun"
  },

  // Scene 18 — The Final Gift
  finalGift: {
    teaseText: "Wait…",
    teaseSubtext: "You thought that was everything?",
    heading: "ONE MORE SURPRISE 🎁",
    buttonText: "UNWRAP SURPRISE",
    giftTitle: "Golden Boarding Pass & Endless Coffee",
    giftImage: "assets/images/gift.jpg",
    giftDescription: "Two roundtrip weekend tickets to Pondicherry next month + a handwritten coupon book for 365 days of warm morning coffee and foot rubs.",
    voucherCode: "NESIIFY-ANANYA-FOREVER"
  },

  // Scene 19 — Emotional Final Reveal
  finalReveal: {
    image: "assets/images/final.jpg",
    quoteLine1: "If I could make one wish for you…",
    quoteLine2: "I’d wish that this year gives you everything you deserve.",
    climaxText: "Happy Birthday, Ananya. ❤️",
    subtext: "May your day be as extraordinary as you are."
  },

  // Scene 20 — Ending & Relive
  ending: {
    title: "THE END",
    subtitle: "…or maybe just the beginning.",
    credits: "Made with ❤️ by Nesiify",
    restartButtonText: "↻ RELIVE YOUR BIRTHDAY UNIVERSE",
    replyPrompt: "Leave a message for Arjun",
    replyPlaceholder: "Write a sweet reply or secret note for Arjun...",
    whatsappSenderNumber: "919876543210" // configurable phone number for direct WhatsApp reply
  }
};
