import { Component, input, inject } from '@angular/core';
import { Game } from '../../models/game.model';
import { GameService } from '../../services/game.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-game-card',
  standalone: true,
  template: `
    @let g = game();
    @let colorKey = gameService.getCatColor(g.category);
    @let col = gameService.getColor(colorKey);
    @let grad = gameService.getCoverGradient(g.category);
    @let st = gameService.statusConfig[g.status];

    <div class="game-card" (click)="onCardClick()">

      <!-- Cover -->
      <div class="cover" [style.background]="grad">
        <!-- Grid overlay -->
        <div class="cover-grid"></div>

        <!-- Category badge -->
        <div class="cat-badge-wrap">
          <span class="cat-badge"
            [style.background]="col.bg"
            [style.color]="col.text"
            [style.border]="'1px solid ' + col.border">
            {{ g.category }}
          </span>
        </div>

        <!-- Status dot -->
        <div class="status-dot"
          [style.background]="st.color"
          [style.box-shadow]="'0 0 8px ' + st.color">
        </div>

        <!-- Cover title text -->
        <div class="cover-title-bg">
          <span class="cover-ghost-title" [style.color]="col.text">{{ g.title }}</span>
        </div>

        <!-- Bottom overlay -->
        <div class="cover-overlay"></div>
        <div class="cover-bottom">
          <div class="game-title">{{ g.title }}</div>
          <div class="game-dev">{{ g.developer }}</div>
        </div>
      </div>

      <!-- Footer -->
      <div class="card-footer">
        <span class="stars">{{ starsDisplay() }}</span>
        <div class="footer-right">
          <span class="platform-tag">{{ g.platform }}</span>
          <span class="year-label">{{ g.year }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .game-card {
      background: #141B2D; border: 1px solid #243050; border-radius: 6px;
      overflow: hidden; cursor: pointer; transition: all 0.25s; position: relative;
    }
    .game-card::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
      background: linear-gradient(90deg,transparent,#00E5FF,transparent);
      opacity: 0; transition: opacity 0.25s;
    }
    .game-card:hover {
      border-color: rgba(0,229,255,0.33); transform: translateY(-3px);
      box-shadow: 0 12px 40px rgba(0,229,255,0.1);
    }
    .game-card:hover::before { opacity: 1; }

    .cover {
      aspect-ratio: 3/4; display: flex; align-items: center; justify-content: center;
      position: relative; overflow: hidden;
    }
    .cover-grid {
      position: absolute; inset: 0; pointer-events: none;
      background-image: linear-gradient(rgba(0,229,255,0.04) 1px,transparent 1px),
        linear-gradient(90deg,rgba(0,229,255,0.04) 1px,transparent 1px);
      background-size: 30px 30px;
    }
    .cat-badge-wrap { position: absolute; top: 0.6rem; left: 0.6rem; z-index: 2; }
    .cat-badge {
      font-family: 'Barlow Condensed',sans-serif; font-weight: 600;
      font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase;
      padding: 2px 8px; border-radius: 2px;
    }
    .status-dot {
      position: absolute; top: 0.6rem; right: 0.6rem; z-index: 2;
      width: 8px; height: 8px; border-radius: 50%;
    }
    .cover-ghost-title {
      font-family: 'Bebas Neue',cursive; font-size: 1.8rem; letter-spacing: 0.08em;
      opacity: 0.25; text-align: center; padding: 1rem; z-index: 1;
    }
    .cover-title-bg {
      position: absolute; inset: 0; display: flex;
      align-items: center; justify-content: center;
    }
    .cover-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(180deg,transparent 40%,rgba(8,12,20,0.97) 100%);
    }
    .cover-bottom {
      position: absolute; bottom: 0; left: 0; right: 0;
      padding: 0.75rem 0.75rem 0.6rem; z-index: 2;
    }
    .game-title {
      font-family: 'Bebas Neue',cursive; font-size: 1.1rem;
      letter-spacing: 0.05em; line-height: 1.1; color: #E2EAF4;
    }
    .game-dev {
      font-family: 'Barlow Condensed',sans-serif; font-size: 0.7rem;
      color: #8FA3C4; letter-spacing: 0.06em; margin-top: 2px;
    }
    .card-footer {
      padding: 0.65rem 0.75rem; display: flex; align-items: center;
      justify-content: space-between; border-top: 1px solid #243050;
    }
    .stars { color: #FFD700; font-size: 0.75rem; letter-spacing: 0.05em; }
    .footer-right { display: flex; gap: 0.4rem; align-items: center; }
    .platform-tag {
      font-family: 'Barlow Condensed',sans-serif; font-size: 0.65rem;
      font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
      padding: 2px 6px; border-radius: 2px; border: 1px solid #243050; color: #8FA3C4;
    }
    .year-label {
      font-family: 'Barlow Condensed',sans-serif; font-size: 0.65rem; color: #5A6A8A;
    }
  `]
})
export class GameCardComponent {
  game = input.required<Game>();
  gameService = inject(GameService);
  toastService = inject(ToastService);

  starsDisplay(): string {
    const r = this.game().rating;
    return '★'.repeat(r) + '☆'.repeat(5 - r);
  }

  onCardClick(): void {
    const g = this.game();
    this.toastService.show(`📋 ${g.title} — ${g.developer} (${g.year})`);
  }
}
