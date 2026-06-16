import { Suit, AlchemicalStage, CardologyCard, PlanetaryPeriod } from "./types";

export const SUITS: Suit[] = ["Hearts", "Clubs", "Diamonds", "Spades"];

export const SUIT_INFOS_MAP: Record<Suit, {
  stage: AlchemicalStage;
  stageName: string;
  season: string;
  element: string;
  description: string;
  governingPlanets: string;
  themeColor: string;
  glowColor: string;
}> = {
  Spades: {
    stage: "Nigredo",
    stageName: "Nigredo (Deconstruction)",
    season: "Winter",
    element: "Air / Swords",
    description: "The realm of the Mind, intellect, and labor. Spades represent the cold, precise frequency of Winter. It is the stage of cutting away illusions, facing karma, and spiritual discipline.",
    governingPlanets: "Saturn and Uranus",
    themeColor: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    glowColor: "rgba(129, 140, 248, 0.15)",
  },
  Hearts: {
    stage: "Albedo",
    stageName: "Albedo (Purification)",
    season: "Spring",
    element: "Water / Cups",
    description: "The realm of the Soul, emotions, and relationships. Hearts represent the fluid, renewing energy of Spring. This is the washing away of the blackened state, turning toward love, intuition, and vulnerability.",
    governingPlanets: "Venus and Neptune",
    themeColor: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    glowColor: "rgba(251, 113, 133, 0.15)",
  },
  Clubs: {
    stage: "Citrinitas",
    stageName: "Citrinitas (Awakening)",
    season: "Summer",
    element: "Fire / Wands",
    description: "The realm of the Will, communication, and knowledge. Clubs represent the heat and creative spark of Summer. This is the activation of the solar plexus—ideas, language, debate, and the pursuit of truth.",
    governingPlanets: "Mars and Earth/Mercury",
    themeColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    glowColor: "rgba(251, 191, 36, 0.15)",
  },
  Diamonds: {
    stage: "Rubedo",
    stageName: "Rubedo (Manifestation)",
    season: "Autumn",
    element: "Earth / Pentacles",
    description: "The realm of the Material, wealth, and values. Diamonds represent the harvest of Autumn. The final alchemical stage where spiritual gold is materialized into physical reality. This is the mastery of the physical domain, trade, and enterprise.",
    governingPlanets: "Jupiter",
    themeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    glowColor: "rgba(52, 211, 153, 0.15)",
  }
};

export const SEPHIROTHIC_MAP: Record<number, {
  title: string;
  kabbalah: string;
  meaning: string;
}> = {
  1: {
    title: "Ace (The Monad / Kether)",
    kabbalah: "Crown / Kether",
    meaning: "Pure potential. The Ace is the initial spark of its element before it takes shape. It is intense, singular desire, often manifesting as a powerful, uncontrolled urge to begin anew."
  },
  2: {
    title: "Two (The Dyad / Chokmah)",
    kabbalah: "Wisdom / Chokmah",
    meaning: "Partnership and reflection. The energy splits, creating duality. Twos require cooperation and represent the tension of opposites, communication, and the mirror of the self."
  },
  3: {
    title: "Three (The Triad / Binah)",
    kabbalah: "Understanding / Binah",
    meaning: "Synthesis and expression. The triangle is formed. Threes are the ultimate creative cards, representing the manifestation of ideas through art, speech, and innovation. They fear boredom."
  },
  4: {
    title: "Four (The Tetrad / Chesed)",
    kabbalah: "Mercy / Chesed",
    meaning: "Foundation and structure. The square. Fours bring stability, borders, and organization. They take the creative energy of the three and build a solid, enduring system around it."
  },
  5: {
    title: "Five (The Pentagram / Geburah)",
    kabbalah: "Strength / Geburah",
    meaning: "Disruption and experience. Fives shatter the stability of the Four. They represent the human spirit (the 5-pointed star), bringing restlessness, travel, sudden changes, and the friction required for growth."
  },
  6: {
    title: "Six (The Hexagram / Tiphareth)",
    kabbalah: "Beauty / Tiphareth",
    meaning: "Harmony and karma. Sixes seek to restore balance after the chaos of the Five. They are the peacemakers, dealing heavily with karmic debts, universal law, and taking responsibility for one's path."
  },
  7: {
    title: "Seven (The Heptagram / Netzach)",
    kabbalah: "Victory / Netzach",
    meaning: "The Mystic Challenge. Sevens test faith. They bring spiritual lessons disguised as physical or emotional obstacles. Success with a Seven requires releasing attachment to the material outcome."
  },
  8: {
    title: "Eight (The Octagon / Hod)",
    kabbalah: "Splendor / Hod",
    meaning: "Power and application. The infinity loop. Eights possess an immense capacity to direct force and control their environment. They are the masters of their specific element in practical application."
  },
  9: {
    title: "Nine (The Enneagram / Yesod)",
    kabbalah: "Foundation / Yesod",
    meaning: "Universal completion. Nines carry the weight of endings. They ask for surrender and letting go of what no longer serves. They require a shift from personal ambition to universal consciousness."
  },
  10: {
    title: "Ten (The Decad / Malkuth)",
    kabbalah: "Kingdom / Malkuth",
    meaning: "The Pinnacle. The culmination of the element on the material plane. Tens have massive reach and ambition. They have mastered the suit and now influence the collective, ready to reset the cycle."
  }
};

export const COURT_SEALS_MAP: Record<number, {
  courtName: string;
  planetarySeal: string;
  sealSymbol: string;
  meaning: string;
}> = {
  11: {
    courtName: "The Jack: The Initiate",
    planetarySeal: "Mercury",
    sealSymbol: "☿",
    meaning: "The Jack is the mutable, quick-silver energy of the court. As the Initiate, they have access to the royal power of their suit but prefer to play with it rather than govern. They are highly creative, deeply intelligent, but can be prone to trickery or immaturity if ungrounded. They are the lyricists, the messengers, and the alchemists translating raw energy into art."
  },
  12: {
    courtName: "The Queen: The Crucible",
    planetarySeal: "The Moon (☽) / Venus (♀)",
    sealSymbol: "☽",
    meaning: "The Queen is the internal master of her element. She represents the Vas Hermeticum (the alchemical vessel). Her power is receptive, intuitive, and magnetic. She rules through deep understanding, emotional intelligence, and nurturing capacity. She does not need to force outcomes; she attracts them through the resonance of her frequency."
  },
  13: {
    courtName: "The King: The Sovereign",
    planetarySeal: "The Sun (☉) / Saturn (♄)",
    sealSymbol: "☉",
    meaning: "The King is the absolute authority. Driven by the external, structural forces of the Sun and Saturn, the King's directive is to build, lead, and command. They have mastered the physical manifestation of their suit. While the Jack plays and the Queen nurtures, the King rules. Their challenge is avoiding the trap of tyranny or rigidity within their domain."
  }
};

// 7 Planetary Periods mapped as an array
export const PLANETARY_PERIODS: PlanetaryPeriod[] = [
  {
    name: "Mercury",
    symbol: "☿",
    planetarySeal: "The Messenger's Seal",
    focus: "Intellect, Communication, Swift Ideas, Learning, & Self-Expression",
    description: "The mind runs at maximum frequency. Perfect for expressing your ideas, starting new short projects, signing agreements, or shifting your mental framework."
  },
  {
    name: "Venus",
    symbol: "♀",
    planetarySeal: "The Radiant Vessel",
    focus: "Relationships, Art, Harmony, Love, aesthetics, & Divine Harmony",
    description: "A period of magnetic attraction and purification. Energy centers on deep soulful relationships, resolving blockages of the heart, and welcoming beautiful material states."
  },
  {
    name: "Mars",
    symbol: "♂",
    planetarySeal: "The Ignition Spark",
    focus: "Ambition, Physical Vitality, Drive, Courage, & Creative Fire",
    description: "The alchemical fires are stoked. High physical momentum, ambition, and courage. Be mindful of sudden tempers or unchanneled impulses; use this fire to build, not burn."
  },
  {
    name: "Jupiter",
    symbol: "♃",
    planetarySeal: "The Expansion Key",
    focus: "Blessings, Vast Abundance, Wisdom, Spiritual Expansion, & Luck",
    description: "The expansive light. A timeframe for absolute alignment with material prosperity, higher wisdom, long-distance journeys, and unexpected fortunes."
  },
  {
    name: "Saturn",
    symbol: "♄",
    planetarySeal: "The Great Architect",
    focus: "Lessons, Restructuring, Divine Discipline, Karma, & Patience",
    description: "Honest reflection and karmic balance. Saturn asks for structure, serious effort, and cutting away superfluous noise. Hard work here establishes generational foundations."
  },
  {
    name: "Uranus",
    symbol: "♅",
    planetarySeal: "The Awakening Lightning",
    focus: "Sudden Breakthroughs, Liberation, Technology, & Community Networks",
    description: "A catalytic awakening. Lightning strikes your structures, sparking brilliant creative breakthroughs. Embrace unconventional pathfinding and trust the unexpected."
  },
  {
    name: "Neptune",
    symbol: "♆",
    planetarySeal: "The Ocean of Dream",
    focus: "Divine Intuition, Dreamscapes, Mystical Solitude, & Surrender",
    description: "The cosmic waters. Boundaries soften; psychic intuition and dreams peak. Ideal for meditation, writing, sound journeys, and letting go of the ego container."
  }
];

export const ALL_DECK_CARDS: CardologyCard[] = [];

// Initialize 52 cards helper
const generateDeck = () => {
  let idx = 1;
  for (const suit of SUITS) {
    for (let val = 1; val <= 13; val++) {
      let valString = "";
      if (val === 1) valString = "Ace";
      else if (val === 11) valString = "Jack";
      else if (val === 12) valString = "Queen";
      else if (val === 13) valString = "King";
      else valString = val.toString();

      const name = `${valString} of ${suit}`;
      const symbol = suit === "Hearts" ? "♥" : suit === "Clubs" ? "♣" : suit === "Diamonds" ? "♦" : "♠";
      const alchemical = SUIT_INFOS_MAP[suit].stage;

      ALL_DECK_CARDS.push({
        suit,
        value: val,
        name,
        symbol,
        alchemical,
        numerologyName: val <= 10 ? SEPHIROTHIC_MAP[val].title : "",
        courtSealName: val > 10 ? COURT_SEALS_MAP[val].courtName : "",
        index: idx
      });
      idx++;
    }
  }
};

generateDeck();

// Helper to determine Cardology Card from Index (1 to 52)
export function getCardByIndex(index: number): CardologyCard {
  const normalized = ((index - 1) % 52) + 1;
  const match = ALL_DECK_CARDS.find(c => c.index === normalized);
  if (match) return match;
  return ALL_DECK_CARDS[0]; // fallback
}

// Convert Month and Day into exact Cardology Birth Card
// Dec 31 is the Joker (Index 0 or specific Joker card)
export function calculateBirthCard(month: number, day: number): CardologyCard & { isJoker: boolean } {
  // Let's protect against edge dates or check for the Joker on Dec 31
  if (month === 12 && day === 31) {
    return {
      suit: "Spades", // Placeholder suit
      value: 0,
      name: "The Joker",
      symbol: "🃏",
      alchemical: "Nigredo", // Beyond stages
      numerologyName: "The Cosmos / Absolute Void",
      courtSealName: "The Sovereign Jester",
      index: 0,
      isJoker: true
    };
  }

  // Formula: 55 - (2 * Month + Day)
  const score = 2 * month + day;
  let index = 55 - score;

  // Let's clamp it in case of leap year calculation errors or invalid inputs
  if (index < 1) index = 1;
  if (index > 52) index = 52;

  const card = getCardByIndex(index);
  return { ...card, isJoker: false };
}

// Calculate the active planetary period based on birthdate and current date
export function getPlanetaryPeriodForUser(birthMonth: number, birthDay: number, current: Date = new Date()): {
  period: PlanetaryPeriod;
  periodIndex: number;
  daysElapsed: number;
} {
  const curYear = current.getFullYear();

  // Find most recent birthday
  let bdayCurrentYear = new Date(curYear, birthMonth - 1, birthDay);
  if (bdayCurrentYear > current) {
    bdayCurrentYear = new Date(curYear - 1, birthMonth - 1, birthDay);
  }

  // Calculate days elapsed
  const msDiff = current.getTime() - bdayCurrentYear.getTime();
  let daysElapsed = Math.floor(msDiff / (1000 * 60 * 60 * 24));

  // If for some reason it's 365, wrap to 364
  if (daysElapsed >= 365 || daysElapsed < 0) {
    daysElapsed = daysElapsed % 364;
    if (daysElapsed < 0) daysElapsed = 0;
  }

  // 7 periods of 52 days each
  const periodIndex = Math.min(Math.floor(daysElapsed / 52), 6);
  return {
    period: PLANETARY_PERIODS[periodIndex],
    periodIndex,
    daysElapsed
  };
}
