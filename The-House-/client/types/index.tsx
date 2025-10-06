export interface Card {
  code: string;
  value: string;
  suit: string;
  image: string;
}

export interface DeckResponse {
  success: boolean;
  deck_id: string;
  remaining: number;
  shuffled?: boolean;
}

export interface DrawResponse {
  success: boolean;
  cards: Card[];
  remaining: number;
}