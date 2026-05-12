export type GameStatus = 'pendiente' | 'jugando' | 'completado' | 'abandonado';

export interface Game {
  id: number;
  title: string;
  developer: string;
  publisher?: string;
  category: string;
  platform: string;
  year?: number;
  rating: number;
  price?: number;
  classification?: string;
  description?: string;
  status: GameStatus;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  color: ColorKey;
  count: number;
}

export type ColorKey = 'neon' | 'plasma' | 'ember' | 'pulse' | 'gold';

export interface ColorConfig {
  hex: string;
  bg: string;
  border: string;
  text: string;
}
