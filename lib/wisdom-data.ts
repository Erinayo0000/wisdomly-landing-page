export type WisdomCategory =
  | "All"
  | "Philosophy"
  | "Courage"
  | "Purpose & Craft"
  | "Resilience"
  | "Reflection";

export interface WisdomQuote {
  id: string;
  folio: string;
  text: string;
  author: string;
  authorRole: string;
  category: Exclude<WisdomCategory, "All">;
  topic: string;
}

export interface ThinkerProfile {
  name: string;
  era: string;
  discipline: string;
  summary: string;
  signatureQuote: string;
  category: Exclude<WisdomCategory, "All">;
}

export const WISDOM_CATEGORIES: WisdomCategory[] = [
  "All",
  "Philosophy",
  "Courage",
  "Purpose & Craft",
  "Resilience",
  "Reflection",
];

export const PHILOSOPHICAL_TOPICS = [
  "Inner Stillness",
  "Moral Courage",
  "Creative Work",
  "Time & Presence",
  "Perseverance",
  "Self-Knowledge",
  "Gratitude",
  "Lifelong Learning",
];

export const WISDOM_QUOTES: WisdomQuote[] = [
  {
    id: "q-01",
    folio: "N° 01",
    text: "It is during our darkest moments that we must focus to see the light.",
    author: "Aristotle",
    authorRole: "Ancient Greek Philosopher",
    category: "Philosophy",
    topic: "Inner Stillness",
  },
  {
    id: "q-02",
    folio: "N° 02",
    text: "A room without books is like a body without a soul.",
    author: "Marcus Tullius Cicero",
    authorRole: "Roman Statesman & Philosopher",
    category: "Reflection",
    topic: "Lifelong Learning",
  },
  {
    id: "q-03",
    folio: "N° 03",
    text: "Knowing is not enough; we must apply. Wishing is not enough; we must do.",
    author: "Johann Wolfgang von Goethe",
    authorRole: "German Poet, Playwright & Thinker",
    category: "Purpose & Craft",
    topic: "Creative Work",
  },
  {
    id: "q-04",
    folio: "N° 04",
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
    authorRole: "Chinese Philosopher",
    category: "Resilience",
    topic: "Perseverance",
  },
  {
    id: "q-05",
    folio: "N° 05",
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    authorRole: "British Statesman & Writer",
    category: "Courage",
    topic: "Moral Courage",
  },
  {
    id: "q-06",
    folio: "N° 06",
    text: "Try not to become a man of success. Rather become a man of value.",
    author: "Albert Einstein",
    authorRole: "Theoretical Physicist",
    category: "Philosophy",
    topic: "Self-Knowledge",
  },
  {
    id: "q-07",
    folio: "N° 07",
    text: "We may encounter many defeats but we must not be defeated.",
    author: "Maya Angelou",
    authorRole: "American Poet & Memoirist",
    category: "Resilience",
    topic: "Perseverance",
  },
  {
    id: "q-08",
    folio: "N° 08",
    text: "Keep your face always toward the sunshine—and shadows will fall behind you.",
    author: "Walt Whitman",
    authorRole: "American Poet & Essayist",
    category: "Reflection",
    topic: "Inner Stillness",
  },
  {
    id: "q-09",
    folio: "N° 09",
    text: "To see what is right and not do it is a lack of courage.",
    author: "Confucius",
    authorRole: "Chinese Philosopher",
    category: "Courage",
    topic: "Moral Courage",
  },
  {
    id: "q-10",
    folio: "N° 10",
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    authorRole: "Diplomat & Humanitarian",
    category: "Purpose & Craft",
    topic: "Time & Presence",
  },
  {
    id: "q-11",
    folio: "N° 11",
    text: "Do not let making a living prevent you from making a life.",
    author: "John Wooden",
    authorRole: "Coach & Educator",
    category: "Reflection",
    topic: "Time & Presence",
  },
  {
    id: "q-12",
    folio: "N° 12",
    text: "You are never too old to set another goal or to dream a new dream.",
    author: "C.S. Lewis",
    authorRole: "British Writer & Scholar",
    category: "Purpose & Craft",
    topic: "Lifelong Learning",
  },
  {
    id: "q-13",
    folio: "N° 13",
    text: "A person who never made a mistake never tried anything new.",
    author: "Albert Einstein",
    authorRole: "Theoretical Physicist",
    category: "Courage",
    topic: "Creative Work",
  },
  {
    id: "q-14",
    folio: "N° 14",
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    authorRole: "Technologist & Co-founder",
    category: "Purpose & Craft",
    topic: "Creative Work",
  },
  {
    id: "q-15",
    folio: "N° 15",
    text: "Never give in except to convictions of honor and good sense.",
    author: "Winston Churchill",
    authorRole: "British Statesman & Writer",
    category: "Courage",
    topic: "Moral Courage",
  },
  {
    id: "q-16",
    folio: "N° 16",
    text: "Do what you can with all you have, wherever you are.",
    author: "Theodore Roosevelt",
    authorRole: "26th President of the United States",
    category: "Resilience",
    topic: "Self-Knowledge",
  },
  {
    id: "q-17",
    folio: "N° 17",
    text: "Success is the sum of small efforts, repeated day-in and day-out.",
    author: "Robert Collier",
    authorRole: "American Author",
    category: "Resilience",
    topic: "Perseverance",
  },
  {
    id: "q-18",
    folio: "N° 18",
    text: "Your time is limited, don't waste it living someone else's life.",
    author: "Steve Jobs",
    authorRole: "Technologist & Co-founder",
    category: "Philosophy",
    topic: "Time & Presence",
  },
];

export const FEATURED_THINKERS: ThinkerProfile[] = [
  {
    name: "Aristotle",
    era: "384 – 322 BCE",
    discipline: "Classical Philosophy",
    summary:
      "Founder of the Lyceum whose writings on ethics, virtue, and human flourishing remain foundational to reflective living.",
    signatureQuote:
      "It is during our darkest moments that we must focus to see the light.",
    category: "Philosophy",
  },
  {
    name: "Confucius",
    era: "551 – 479 BCE",
    discipline: "Moral & Social Thought",
    summary:
      "Teacher and philosopher whose maxims emphasize steady character, moral courage, and lifelong self-cultivation.",
    signatureQuote:
      "It does not matter how slowly you go as long as you do not stop.",
    category: "Resilience",
  },
  {
    name: "Marcus Tullius Cicero",
    era: "106 – 43 BCE",
    discipline: "Stoic-Influenced Letters",
    summary:
      "Roman orator and essayist who championed humane learning, civic duty, and the quiet solace of reading.",
    signatureQuote: "A room without books is like a body without a soul.",
    category: "Reflection",
  },
  {
    name: "Johann Wolfgang von Goethe",
    era: "1749 – 1832",
    discipline: "Literature & Inquiry",
    summary:
      "Poet, dramatist, and naturalist whose insights bridge contemplation and purposeful action in daily life.",
    signatureQuote:
      "Knowing is not enough; we must apply. Wishing is not enough; we must do.",
    category: "Purpose & Craft",
  },
  {
    name: "Maya Angelou",
    era: "1928 – 2014",
    discipline: "Poetry & Memoir",
    summary:
      "Celebrated poet and civil-rights voice whose words illuminate dignity, endurance, and resilience of spirit.",
    signatureQuote: "We may encounter many defeats but we must not be defeated.",
    category: "Resilience",
  },
  {
    name: "Eleanor Roosevelt",
    era: "1884 – 1962",
    discipline: "Humanitarian Leadership",
    summary:
      "Stateswoman and author remembered for plainspoken wisdom on courage, conscience, and hopeful action.",
    signatureQuote:
      "The future belongs to those who believe in the beauty of their dreams.",
    category: "Courage",
  },
];

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.wisdomly.org";

export const DEVELOPER_STORE_URL =
  "https://play.google.com/store/apps/developer?id=K%E2%80%99+ELEGANCE+UNI.";

export const CONTACT_EMAIL = "hello@wisdomly.top";

export const EDITORIAL_IMAGES = {
  libraryHero:
    "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=80",
  journalWrite:
    "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
  openBook:
    "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1200&q=80",
  bookShelf:
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80",
  quietStudy:
    "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80",
  readingTable:
    "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=80",
};
