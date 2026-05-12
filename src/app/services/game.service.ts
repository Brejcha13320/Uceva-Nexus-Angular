import { Injectable, signal, computed } from '@angular/core';
import { Game, Category, ColorKey, ColorConfig } from '../models/game.model';

@Injectable({ providedIn: 'root' })
export class GameService {

  readonly colorMap: Record<ColorKey, ColorConfig> = {
    neon:   { hex: '#00E5FF', bg: '#00E5FF15', border: '#00E5FF44', text: '#00E5FF' },
    plasma: { hex: '#7B2FFF', bg: '#7B2FFF15', border: '#7B2FFF44', text: '#9B5FFF' },
    ember:  { hex: '#FF4B1F', bg: '#FF4B1F15', border: '#FF4B1F44', text: '#FF6B4F' },
    pulse:  { hex: '#39FF5C', bg: '#39FF5C15', border: '#39FF5C44', text: '#39FF5C' },
    gold:   { hex: '#FFD700', bg: '#FFD70015', border: '#FFD70044', text: '#FFD700' },
  };

  readonly catColorMap: Record<string, ColorKey> = {
    'Acción': 'ember', 'RPG': 'plasma', 'Estrategia': 'pulse',
    'Aventura': 'neon', 'Terror': 'gold', 'Deportes': 'pulse',
    'Simulación': 'plasma', 'Indie': 'neon',
  };

  readonly coverGradients: Record<string, string> = {
    'Acción':    'linear-gradient(135deg,#1a0a0a 0%,#2d0d0d 50%,#0a0a1a 100%)',
    'RPG':       'linear-gradient(135deg,#0a0a1a 0%,#15103a 50%,#0a1520 100%)',
    'Estrategia':'linear-gradient(135deg,#0a1a0a 0%,#0d2d1a 50%,#0a0a1a 100%)',
    'Aventura':  'linear-gradient(135deg,#0a101a 0%,#1a2040 50%,#100a20 100%)',
    'Terror':    'linear-gradient(135deg,#0a0a0a 0%,#1a0d1a 50%,#0d0a0d 100%)',
    'Deportes':  'linear-gradient(135deg,#0a1520 0%,#102030 50%,#0a0a15 100%)',
  };

  readonly catIcons: Record<string, string> = {
    Acción: '⚔', RPG: '🧙', Estrategia: '♟', Aventura: '🗺',
    Terror: '💀', Deportes: '⚽', Simulación: '🏗', Indie: '🎨',
  };

  readonly statusConfig = {
    completado: { color: '#39FF5C', label: 'Completado' },
    jugando:    { color: '#00E5FF', label: 'Jugando' },
    pendiente:  { color: '#FFD700', label: 'Pendiente' },
    abandonado: { color: '#FF4B1F', label: 'Abandonado' },
  };

  private _games = signal<Game[]>([
    { id: 1, title: 'Elden Ring',          developer: 'FromSoftware',    category: 'RPG',       platform: 'PC',     year: 2022, rating: 5, status: 'completado' },
    { id: 2, title: 'Cyberpunk 2077',      developer: 'CD Projekt RED',  category: 'Acción',    platform: 'PS5',    year: 2020, rating: 4, status: 'jugando' },
    { id: 3, title: 'Hades II',            developer: 'Supergiant Games',category: 'Acción',    platform: 'PC',     year: 2024, rating: 5, status: 'jugando' },
    { id: 4, title: 'Civilization VII',    developer: 'Firaxis',         category: 'Estrategia',platform: 'PC',     year: 2025, rating: 3, status: 'pendiente' },
    { id: 5, title: 'Silent Hill 2 Remake',developer: 'Bloober Team',    category: 'Terror',    platform: 'PS5',    year: 2024, rating: 4, status: 'completado' },
    { id: 6, title: 'Zelda: TotK',         developer: 'Nintendo EPD',    category: 'Aventura',  platform: 'Switch', year: 2023, rating: 5, status: 'completado' },
  ]);

  private _categories = signal<Category[]>([
    { id: 1, name: 'Acción',     description: 'Juegos centrados en reflejos y combate.',         color: 'ember',  count: 2 },
    { id: 2, name: 'RPG',        description: 'Juegos de rol con narrativa y progresión.',        color: 'plasma', count: 1 },
    { id: 3, name: 'Estrategia', description: 'Toma de decisiones y planificación táctica.',     color: 'pulse',  count: 1 },
    { id: 4, name: 'Aventura',   description: 'Exploración y resolución de puzzles.',            color: 'neon',   count: 1 },
    { id: 5, name: 'Terror',     description: 'Survival horror y atmósferas oscuras.',           color: 'gold',   count: 1 },
    { id: 6, name: 'Deportes',   description: 'Simulaciones deportivas competitivas.',           color: 'neon',   count: 0 },
    { id: 7, name: 'Simulación', description: 'Mundos y sistemas simulados en detalle.',         color: 'plasma', count: 0 },
    { id: 8, name: 'Indie',      description: 'Títulos independientes y experimentales.',        color: 'pulse',  count: 0 },
  ]);

  readonly games = this._games.asReadonly();
  readonly categories = this._categories.asReadonly();
  readonly gameCount = computed(() => this._games().length);
  readonly categoryCount = computed(() => this._categories().length);
  readonly mostPopularCat = computed(() => {
    const cats = this._categories();
    return cats.reduce((a, b) => a.count > b.count ? a : b, cats[0]);
  });

  addGame(game: Omit<Game, 'id'>): void {
    const id = Math.max(0, ...this._games().map(g => g.id)) + 1;
    this._games.update(gs => [...gs, { ...game, id }]);
    this._categories.update(cats => cats.map(c =>
      c.name === game.category ? { ...c, count: c.count + 1 } : c
    ));
  }

  addCategory(cat: Omit<Category, 'id' | 'count'>): void {
    const id = Math.max(0, ...this._categories().map(c => c.id)) + 1;
    this._categories.update(cs => [...cs, { ...cat, id, count: 0 }]);
  }

  deleteCategory(id: number): void {
    this._categories.update(cs => cs.filter(c => c.id !== id));
  }

  getCategoryNames(): string[] {
    return this._categories().map(c => c.name);
  }

  getColor(colorKey: ColorKey) {
    return this.colorMap[colorKey];
  }

  getCoverGradient(cat: string): string {
    return this.coverGradients[cat] ?? 'linear-gradient(135deg,#141B2D 0%,#0D1220 100%)';
  }

  getCatColor(cat: string): ColorKey {
    return this.catColorMap[cat] ?? 'neon';
  }
}
