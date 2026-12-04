/**
 * FAMILY PHOTOS DATA FILE
 * ========================================================
 * Uses the real family photos stored in `public/`:
 * - `/1.jpg` -> Hero center portrait
 * - `/2.jpeg` to `/20.jpeg` -> Galleries, Horizontal Scroll, 3D Ring, and Film Strips
 * ========================================================
 */

export const COUPLE_HERO_IMAGE = "/1.jpg";

export const TIMELINE_STORIES = [
  {
    year: "2001",
    tag: "The Sacred Vows",
    title: "Where Forever Began",
    location: "Midnapore Heritage Courtyard",
    description: "Surrounded by holy fire, marigold garlands, and the sacred blowing of conch shells, two souls promised to walk hand-in-hand for eternity.",
    image: "/2.jpeg",
    quote: "Two hearts intertwined under the blessings of elders.",
    accent: "#f59e0b"
  },
  {
    year: "2004",
    tag: "Building Our Sanctuary",
    title: "The Warmth of Our First Home",
    location: "Midnapore Town",
    description: "Every brick laid with sacrifices, every room filled with joyous laughter. The dawn of parenthood and creating a haven filled with endless love.",
    image: "/3.jpeg",
    quote: "Home isn't a place, it's where both of you are.",
    accent: "#cbd5e1"
  },
  {
    year: "2010",
    tag: "Decades of Devotion",
    title: "Growing Stronger Through Seasons",
    location: "Travels & Family Festivities",
    description: "Through monsoon rains, Durga Puja pandal hops in Kolkata, and quiet evening teas on the balcony, your partnership grew into an anchor of resilience.",
    image: "/4.jpeg",
    quote: "Through every high and low, you remained each other's compass.",
    accent: "#f59e0b"
  },
  {
    year: "2017",
    tag: "Silver Horizons",
    title: "A Pillar of Wisdom & Grace",
    location: "Family Gatherings & Milestone Anniversaries",
    description: "Teaching all of us the true meaning of commitment, patience, and selfless devotion. Watching our family bloom under your gentle shade.",
    image: "/5.jpeg",
    quote: "Love is not about looking at each other, but looking in the same direction.",
    accent: "#cbd5e1"
  },
  {
    year: "2024-2026",
    tag: "The Silver Jubilee",
    title: "25 Years of Golden Memories",
    location: "Midnapore, 27th December",
    description: "A quarter of a century of timeless romance. Tonight, we celebrate the bond that inspired every smile in our lives.",
    image: "/6.jpeg",
    quote: "Cheers to 25 years down, and a lifetime of happiness to go!",
    accent: "#f59e0b"
  }
];

export const CIRCULAR_REEL_MEMORIES = [
  {
    id: 1,
    title: "The Auspicious Beginning",
    subtitle: "Sindoor Khela & Sacred Vows",
    year: "2001",
    image: "/7.jpeg"
  },
  {
    id: 2,
    title: "First Train Ride Together",
    subtitle: "Kolkata to Midnapore Memories",
    year: "2001",
    image: "/8.jpeg"
  },
  {
    id: 3,
    title: "The Joy of Parenthood",
    subtitle: "Welcoming New Blessings",
    year: "2003",
    image: "/9.jpeg"
  },
  {
    id: 4,
    title: "Golden Sunsets in Digha",
    subtitle: "Weekend Escapes by the Shore",
    year: "2008",
    image: "/10.jpeg"
  },
  {
    id: 5,
    title: "Durga Puja Together",
    subtitle: "Dhaak Beats & Festive Smiles",
    year: "2013",
    image: "/11.jpeg"
  },
  {
    id: 6,
    title: "A Decade of Laughter",
    subtitle: "Mom's Cooking & Dad's Jokes",
    year: "2018",
    image: "/12.jpeg"
  },
  {
    id: 7,
    title: "Silver Milestone Unlocked",
    subtitle: "25 Magical Chapters",
    year: "2024",
    image: "/13.jpeg"
  },
  {
    id: 8,
    title: "Here's to Forever",
    subtitle: "Celebrating with Family & Friends",
    year: "27 Dec",
    image: "/14.jpeg"
  }
];

export const GALLERY_PHOTOS = [
  {
    id: "g1",
    title: "Timeless Embrace",
    caption: "The gentle warmth that makes our house feel like home.",
    category: "together",
    image: "/15.jpeg",
    orientation: "portrait"
  },
  {
    id: "g2",
    title: "The Sacred Rituals",
    caption: "When hands joined in friendship, respect and timeless trust.",
    category: "wedding",
    image: "/16.jpeg",
    orientation: "landscape"
  },
  {
    id: "g3",
    title: "Mom's Radiant Smile",
    caption: "Her laughter has always been the music of our family.",
    category: "candid",
    image: "/17.jpeg",
    orientation: "portrait"
  },
  {
    id: "g4",
    title: "Dad's Constant Guidance",
    caption: "A rock of support who always put family before everything.",
    category: "candid",
    image: "/18.jpeg",
    orientation: "landscape"
  },
  {
    id: "g5",
    title: "Celebrations & Festivities",
    caption: "Countless sweet dishes, lights, and family gatherings.",
    category: "family",
    image: "/19.jpeg",
    orientation: "portrait"
  },
  {
    id: "g6",
    title: "Silver Rings & Eternal Promises",
    caption: "Symbolizing 25 brilliant years of unity and companionship.",
    category: "wedding",
    image: "/20.jpeg",
    orientation: "portrait"
  },
  {
    id: "g7",
    title: "Evening Strolls Together",
    caption: "Still holding hands, just as they did on day one.",
    category: "together",
    image: "/3.jpeg",
    orientation: "portrait"
  },
  {
    id: "g8",
    title: "Generations of Happiness",
    caption: "Surrounded by loved ones from Kolkata, Midnapore, and all around.",
    category: "family",
    image: "/9.jpeg",
    orientation: "landscape"
  },
  {
    id: "g9",
    title: "Cheers to 25 Years!",
    caption: "A milestone that proves real love only deepens with time.",
    category: "together",
    image: "/12.jpeg",
    orientation: "landscape"
  }
];

export const INITIAL_BLESSINGS = [
  {
    id: 1,
    name: "Mukherjee Family (Kolkata)",
    relation: "Cousins & Relatives",
    message: "25 glorious years! Sending our heartiest congratulations all the way from Kolkata. Can't wait to embrace you both on 27th evening in Midnapore!",
    date: "A few moments ago",
    badge: "Kolkata Guest"
  },
  {
    id: 2,
    name: "Debashis & Sharmila Kaku",
    relation: "Family Friends",
    message: "Watching your journey for the last quarter of a century has been an absolute inspiration. May Mahaprabhu bless you with another 25 blissful years together!",
    date: "1 hour ago",
    badge: "Close Family"
  },
  {
    id: 3,
    name: "Sneha & Rahul",
    relation: "Nephew & Niece",
    message: "Best couple award forever! Mausi and Mamu, you are our benchmark for true love. Counting down the seconds for the cake cutting!",
    date: "3 hours ago",
    badge: "Family"
  }
];
