import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { GameService } from '../../services/game.service';
import { ToastService } from '../../services/toast.service';
import { ColorKey } from '../../models/game.model';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [FormsModule, DecimalPipe],
  template: `
    <div class="page-inner">

      <!-- Header -->
      <div class="page-header">
        <div>
          <div class="page-label">// Gestión</div>
          <h1 class="page-title"><span class="ember-glow">Categorías</span></h1>
        </div>
        <button class="btn-ember" (click)="showForm.set(!showForm())">
          {{ showForm() ? '✕ Cerrar' : '+ Nueva Categoría' }}
        </button>
      </div>

      <!-- New cat form -->
      @if (showForm()) {
        <div class="new-cat-form">
          <div class="form-section-label">Crear nueva categoría</div>
          <div class="form-row">
            <div class="field">
              <label class="field-label">Nombre *</label>
              <input class="game-input" type="text" placeholder="Ej. Souls-like" [(ngModel)]="newCat.name">
            </div>
            <div class="field">
              <label class="field-label">Color</label>
              <select class="game-input" [(ngModel)]="newCat.color">
                <option value="neon">Cyan</option>
                <option value="plasma">Púrpura</option>
                <option value="ember">Naranja</option>
                <option value="pulse">Verde</option>
                <option value="gold">Dorado</option>
              </select>
            </div>
            <div class="field field-btn">
              <label class="field-label">&nbsp;</label>
              <button class="btn-ember" (click)="addCategory()">Crear</button>
            </div>
          </div>
          <div class="field" style="margin-top:0.75rem">
            <label class="field-label">Descripción</label>
            <input class="game-input" type="text" placeholder="Descripción breve de la categoría..." [(ngModel)]="newCat.description">
          </div>
        </div>
      }

      <!-- Stats -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-number" style="color:#00E5FF">{{ gameService.categoryCount() }}</div>
          <div class="stat-label">Total cats.</div>
        </div>
        <div class="stat-card">
          <div class="stat-number" style="color:#7B2FFF">{{ gameService.categoryCount() }}</div>
          <div class="stat-label">Activas</div>
        </div>
        <div class="stat-card">
          <div class="stat-number" style="color:#39FF5C">{{ gameService.gameCount() }}</div>
          <div class="stat-label">Juegos registrados</div>
        </div>
        <div class="stat-card">
          <div class="stat-number" style="color:#FF4B1F; font-size:1.6rem">
            {{ gameService.mostPopularCat().name }}
          </div>
          <div class="stat-label">Más popular</div>
        </div>
      </div>

      <!-- Category grid -->
      <div class="cat-grid">
        @for (cat of gameService.categories(); track cat.id) {
          @let col = gameService.getColor(cat.color);
          @let barW = (cat.count / maxCount()) * 100;
          @let icon = gameService.catIcons[cat.name] || '🎮';
          <div class="cat-card">
            <div class="cat-card-top">
              <div class="cat-icon-wrap" [style.background]="col.bg" [style.border]="'1px solid ' + col.border">
                <span>{{ icon }}</span>
              </div>
              <div class="cat-info">
                <div class="cat-name" [style.color]="col.text">{{ cat.name }}</div>
                <div class="cat-count">{{ cat.count }} juego{{ cat.count !== 1 ? 's' : '' }}</div>
              </div>
              <button class="del-btn" (click)="deleteCategory(cat.id)" title="Eliminar">✕</button>
            </div>
            <p class="cat-desc">{{ cat.description }}</p>
            <div class="bar-wrap">
              <div class="bar-labels">
                <span class="bar-hint">Uso</span>
                <span class="bar-pct" [style.color]="col.text">{{ barW | number:'1.0-0' }}%</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" [style.width.%]="barW" [style.background]="col.hex"></div>
              </div>
            </div>
          </div>
        }
      </div>

    </div>
  `,
  styles: [`
    .page-inner { max-width: 1280px; margin: 0 auto; padding: 2.5rem 1.5rem; }
    .page-header {
      display: flex; align-items: flex-end; justify-content: space-between;
      margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;
    }
    .page-label {
      font-family: 'Barlow Condensed',sans-serif; font-size: 0.75rem;
      letter-spacing: 0.2em; color: #FF4B1F; text-transform: uppercase; margin-bottom: 0.4rem;
    }
    .page-title {
      font-family: 'Bebas Neue',cursive; font-size: 3rem; letter-spacing: 0.05em; margin: 0; color: #E2EAF4;
    }
    .ember-glow { color: #FF4B1F; text-shadow: 0 0 20px rgba(255,75,31,0.9),0 0 40px rgba(255,75,31,0.5); }

    /* Form */
    .new-cat-form {
      background: #0D1220; border: 1px solid rgba(255,75,31,0.27); border-radius: 6px;
      padding: 1.5rem; margin-bottom: 2rem;
    }
    .form-section-label {
      font-family: 'Barlow Condensed',sans-serif; font-size: 0.75rem;
      letter-spacing: 0.18em; color: #FF4B1F; text-transform: uppercase; margin-bottom: 1.25rem;
    }
    .form-row { display: grid; grid-template-columns: 1fr 1fr auto; gap: 1rem; align-items: end; }
    .field { display: flex; flex-direction: column; }
    .field-btn { justify-content: flex-end; }
    .field-label {
      font-family: 'Barlow Condensed',sans-serif; font-size: 0.7rem;
      letter-spacing: 0.15em; text-transform: uppercase; color: #8FA3C4; margin-bottom: 0.4rem;
    }
    .game-input {
      background: #080C14; border: 1px solid #243050; color: #E2EAF4;
      font-family: 'Barlow',sans-serif; padding: 0.625rem 0.875rem;
      border-radius: 4px; outline: none; font-size: 0.9rem; transition: border-color 0.2s;
    }
    .game-input:focus { border-color: #FF4B1F; box-shadow: 0 0 0 3px rgba(255,75,31,0.12); }
    .game-input::placeholder { color: #5A6A8A; }
    select.game-input option { background: #080C14; }

    /* Stats */
    .stats-grid {
      display: grid; grid-template-columns: repeat(4,1fr); gap: 1rem; margin-bottom: 2rem;
    }
    .stat-card {
      background: #141B2D; border: 1px solid #243050; border-radius: 4px;
      padding: 1rem; text-align: center;
    }
    .stat-number { font-family: 'Bebas Neue',cursive; font-size: 2.25rem; letter-spacing: 0.05em; }
    .stat-label {
      font-family: 'Barlow Condensed',sans-serif; font-size: 0.7rem;
      letter-spacing: 0.15em; text-transform: uppercase; color: #5A6A8A;
    }

    /* Category grid */
    .cat-grid {
      display: grid; grid-template-columns: repeat(auto-fill,minmax(280px,1fr)); gap: 1rem;
    }
    .cat-card {
      background: #141B2D; border: 1px solid #243050; border-radius: 6px;
      padding: 1.25rem; transition: all 0.2s;
    }
    .cat-card:hover { border-color: rgba(123,47,255,0.33); box-shadow: 0 8px 30px rgba(123,47,255,0.1); }
    .cat-card-top { display: flex; align-items: flex-start; gap: 0.75rem; margin-bottom: 0.75rem; }
    .cat-icon-wrap {
      width: 40px; height: 40px; border-radius: 6px; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center; font-size: 1.2rem;
    }
    .cat-info { flex: 1; }
    .cat-name {
      font-family: 'Barlow Condensed',sans-serif; font-weight: 700; font-size: 1rem;
      letter-spacing: 0.06em; text-transform: uppercase;
    }
    .cat-count { font-size: 0.75rem; color: #5A6A8A; }
    .del-btn {
      background: transparent; border: 1px solid #243050; color: #5A6A8A;
      width: 28px; height: 28px; border-radius: 4px; cursor: pointer; font-size: 0.75rem;
      display: flex; align-items: center; justify-content: center; transition: all 0.2s; flex-shrink: 0;
    }
    .del-btn:hover { border-color: rgba(255,75,31,0.27); color: #FF4B1F; }
    .cat-desc { font-size: 0.8rem; color: #8FA3C4; line-height: 1.5; margin: 0 0 1rem; }

    .bar-wrap { margin-top: auto; }
    .bar-labels {
      display: flex; justify-content: space-between; margin-bottom: 0.3rem;
    }
    .bar-hint {
      font-family: 'Barlow Condensed',sans-serif; font-size: 0.65rem;
      letter-spacing: 0.12em; text-transform: uppercase; color: #5A6A8A;
    }
    .bar-pct { font-family: 'Barlow Condensed',sans-serif; font-size: 0.65rem; }
    .bar-track { height: 3px; background: #243050; border-radius: 2px; overflow: hidden; }
    .bar-fill { height: 100%; border-radius: 2px; transition: width 0.5s; }

    /* Buttons */
    .btn-ember {
      padding: 0.65rem 1.5rem; border-radius: 4px; font-size: 0.85rem; cursor: pointer;
      background: linear-gradient(135deg,#FF4B1F,#CC3010); border: 1px solid #FF6B4F;
      color: white; font-family: 'Barlow Condensed',sans-serif; font-weight: 600;
      letter-spacing: 0.08em; text-transform: uppercase; transition: all 0.2s; white-space: nowrap;
    }
    .btn-ember:hover { box-shadow: 0 0 20px rgba(255,75,31,0.5); }
  `]
})
export class CategoriesComponent {
  gameService = inject(GameService);
  toastService = inject(ToastService);

  showForm = signal(false);
  newCat = { name: '', color: 'neon' as ColorKey, description: '' };

  maxCount(): number {
    const cats = this.gameService.categories();
    return Math.max(this.gameService.gameCount(), 1);
  }

  addCategory(): void {
    if (!this.newCat.name.trim()) {
      this.toastService.show('⚠ Ingresa un nombre para la categoría', true);
      return;
    }
    this.gameService.addCategory({
      name: this.newCat.name.trim(),
      description: this.newCat.description.trim() || 'Sin descripción.',
      color: this.newCat.color,
    });
    this.toastService.show(`✓ Categoría "${this.newCat.name}" creada`);
    this.newCat = { name: '', color: 'neon', description: '' };
    this.showForm.set(false);
  }

  deleteCategory(id: number): void {
    this.gameService.deleteCategory(id);
    this.toastService.show('Categoría eliminada');
  }
}
