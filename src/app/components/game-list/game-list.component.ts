import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GameService } from '../../services/game.service';
import { GameCardComponent } from '../game-card/game-card.component';

@Component({
  selector: 'app-game-list',
  standalone: true,
  imports: [FormsModule, GameCardComponent],
  template: `
    <!-- Hero banner -->
    <div class="hero">
      <div class="hero-bg-glow glow-right"></div>
      <div class="hero-bg-glow glow-left"></div>
      <div class="grid-art"></div>

      <div class="hero-inner">
        <div class="hero-label">// Biblioteca principal</div>
        <h1 class="hero-title">Tu <span class="neon-glow">Colección</span></h1>
        <p class="hero-sub">Gestiona y explora tu biblioteca de videojuegos con información detallada y categorización.</p>

        <!-- Filters -->
        <div class="filters">
          <div class="search-wrap">
            <span class="search-icon">🔍</span>
            <input
              class="game-input search-input"
              type="text"
              placeholder="Buscar juego..."
              [(ngModel)]="searchQuery"
            />
          </div>

          <select class="game-input" [(ngModel)]="filterCat">
            <option value="">Todas las categorías</option>
            @for (cat of gameService.getCategoryNames(); track cat) {
              <option [value]="cat">{{ cat }}</option>
            }
          </select>

          <select class="game-input" [(ngModel)]="filterPlat">
            <option value="">Todas las plataformas</option>
            @for (p of platforms; track p) {
              <option [value]="p">{{ p }}</option>
            }
          </select>
        </div>
      </div>
    </div>

    <!-- Grid -->
    <div class="page-inner">
      @if (filtered().length) {
        <div class="games-grid">
          @for (game of filtered(); track game.id) {
            <app-game-card [game]="game" />
          }
        </div>
      } @else {
        <div class="empty-state">
          <div class="empty-title">SIN RESULTADOS</div>
          <p class="empty-sub">Prueba con otros filtros o registra nuevos juegos.</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .hero {
      background: #0D1220; border-bottom: 1px solid #243050;
      position: relative; overflow: hidden; padding: 3rem 0 2.5rem;
    }
    .grid-art {
      position: absolute; inset: 0;
      background-image: linear-gradient(rgba(0,229,255,0.03) 1px,transparent 1px),
        linear-gradient(90deg,rgba(0,229,255,0.03) 1px,transparent 1px);
      background-size: 40px 40px; pointer-events: none;
    }
    .hero-bg-glow { position: absolute; border-radius: 50%; pointer-events: none; }
    .glow-right { right: 5%; top: -20%; width: 400px; height: 400px; background: radial-gradient(circle,rgba(123,47,255,0.12) 0%,transparent 70%); }
    .glow-left { left: 15%; bottom: -30%; width: 300px; height: 300px; background: radial-gradient(circle,rgba(0,229,255,0.08) 0%,transparent 70%); }

    .hero-inner { max-width: 1280px; margin: 0 auto; padding: 0 1.5rem; position: relative; }
    .hero-label {
      font-family: 'Barlow Condensed',sans-serif; font-size: 0.75rem;
      letter-spacing: 0.2em; color: #00E5FF; text-transform: uppercase; margin-bottom: 0.5rem;
    }
    .hero-title {
      font-family: 'Bebas Neue',cursive; font-size: 4rem;
      letter-spacing: 0.05em; margin: 0; line-height: 0.9; color: #E2EAF4;
    }
    .neon-glow { color: #00E5FF; text-shadow: 0 0 20px rgba(0,229,255,0.8),0 0 40px rgba(0,229,255,0.4); }
    .hero-sub { color: #5A6A8A; margin-top: 0.75rem; font-size: 0.95rem; max-width: 500px; }

    .filters { display: flex; gap: 0.75rem; margin-top: 1.75rem; flex-wrap: wrap; }
    .search-wrap { position: relative; flex: 1; min-width: 200px; max-width: 360px; }
    .search-icon { position: absolute; left: 0.75rem; top: 50%; transform: translateY(-50%); color: #5A6A8A; font-size: 0.85rem; }
    .search-input { padding-left: 2.25rem !important; }

    .game-input {
      background: #0D1220; border: 1px solid #243050; color: #E2EAF4;
      font-family: 'Barlow',sans-serif; transition: border-color 0.2s,box-shadow 0.2s;
      width: 100%; padding: 0.625rem 0.875rem; border-radius: 4px; outline: none; font-size: 0.9rem;
    }
    .game-input:focus { border-color: #00E5FF; box-shadow: 0 0 0 3px rgba(0,229,255,0.12); }
    .game-input::placeholder { color: #5A6A8A; }
    select.game-input { width: auto; min-width: 150px; }
    select.game-input option { background: #0D1220; }

    .page-inner { max-width: 1280px; margin: 0 auto; padding: 2rem 1.5rem; }
    .games-grid {
      display: grid; grid-template-columns: repeat(auto-fill,minmax(200px,1fr)); gap: 1.25rem;
    }
    .empty-state { text-align: center; padding: 5rem 0; }
    .empty-title {
      font-family: 'Bebas Neue',cursive; font-size: 3rem; color: #243050; letter-spacing: 0.1em;
    }
    .empty-sub { color: #5A6A8A; margin-top: 0.5rem; }
  `]
})
export class GameListComponent {
  gameService = inject(GameService);

  searchQuery = signal('');
  filterCat   = signal('');
  filterPlat  = signal('');

  readonly platforms = ['PC', 'PS5', 'PS4', 'Xbox', 'Switch'];

  filtered = computed(() => {
    const q    = this.searchQuery().toLowerCase();
    const cat  = this.filterCat();
    const plat = this.filterPlat();
    return this.gameService.games().filter(g =>
      (!q    || g.title.toLowerCase().includes(q) || g.developer.toLowerCase().includes(q)) &&
      (!cat  || g.category === cat) &&
      (!plat || g.platform.includes(plat))
    );
  });

  // Two-way binding helpers for ngModel → signals
  get _search() { return this.searchQuery(); }
  set _search(v: string) { this.searchQuery.set(v); }

  get _cat() { return this.filterCat(); }
  set _cat(v: string) { this.filterCat.set(v); }

  get _plat() { return this.filterPlat(); }
  set _plat(v: string) { this.filterPlat.set(v); }
}
