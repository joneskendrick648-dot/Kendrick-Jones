export type Suit = 'Hearts' | 'Clubs' | 'Diamonds' | 'Spades';

export type AlchemicalStage = 'Nigredo' | 'Albedo' | 'Citrinitas' | 'Rubedo';

export interface AlchemicalStageInfo {
  stage: AlchemicalStage;
  season: string;
  element: string;
  meaning: string;
  astrology: string;
}

export interface NumerologyMeaning {
  title: string;
  kabbalah: string;
  meaning: string;
}

export interface PlanetarySealMeaning {
  title: string;
  sealName: string;
  symbol: string;
  description: string;
}

export interface CardologyCard {
  suit: Suit;
  value: number; // 1 to 13, or 0 for Joker
  name: string; // e.g., "Ace of Hearts"
  symbol: string; // ♥, ♣, ♦, ♠
  alchemical: AlchemicalStage;
  numerologyName: string; // e.g. "The Monad / Kether"
  courtSealName?: string; // e.g. "The Initiate"
  index: number;
}

export interface PlanetaryPeriod {
  name: string;
  symbol: string;
  focus: string;
  description: string;
  planetarySeal: string;
}
