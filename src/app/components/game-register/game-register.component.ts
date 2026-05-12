import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GameService } from '../../services/game.service';
import { ToastService } from '../../services/toast.service';
import { GameStatus } from '../../models/game.model';

@Component({
  selector: 'app-game-register',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="page-inner">

      <!-- Header -->
      <div class="page-header">
        <div class="page-label">// Nuevo registro</div>
        <h1 class="page-title">Registrar <span class="plasma-glow">Videojuego</span></h1>
      </div>

      <div class="form-layout">

        <!-- Preview panel -->
        <div class="preview-col">
          <div class="preview-card">
            <div class="cover-preview" [style.background]="coverGrad()">
              <div class="cover-grid"></div>
              @if (form.title) {
                <span class="cover-text" [style.color]="coverColor()">{{ form.title }}</span>
              } @else {
                <div class="cover-empty">
                  <div class="cover-icon">🎮</div>
                  <div class="cover-hint">Sin portada</div>
                </div>
              }
              <div class="cover-fade"></div>
            </div>
            <div class="preview-footer">
              <div class="preview-title">{{ form.title || '—' }}</div>
              <div class="preview-meta">
                {{ previewMeta }}
              </div>
            </div>
          </div>

          <!-- Tip -->
          <div class="info-tip">
            <div class="tip-label">Info</div>
            <p class="tip-text">Registra los datos completos del juego para una mejor organización de tu colección.</p>
          </div>
        </div>

        <!-- Form -->
        <div class="form-card">

          <!-- Title -->
          <div class="field">
            <label class="field-label">Título del juego *</label>
            <input class="game-input" type="text" placeholder="Ej. Cyberpunk 2077" [(ngModel)]="form.title">
          </div>

          <!-- Dev + Pub -->
          <div class="field-row">
            <div class="field">
              <label class="field-label">Desarrollador *</label>
              <input class="game-input" type="text" placeholder="Ej. CD Projekt RED" [(ngModel)]="form.developer">
            </div>
            <div class="field">
              <label class="field-label">Publicador</label>
              <input class="game-input" type="text" placeholder="Ej. CD Projekt" [(ngModel)]="form.publisher">
            </div>
          </div>

          <!-- Cat + Platform -->
          <div class="field-row">
            <div class="field">
              <label class="field-label">Categoría *</label>
              <select class="game-input" [(ngModel)]="form.category">
                <option value="">Seleccionar...</option>
                @for (cat of gameService.getCategoryNames(); track cat) {
                  <option [value]="cat">{{ cat }}</option>
                }
              </select>
            </div>
            <div class="field">
              <label class="field-label">Plataforma *</label>
              <select class="game-input" [(ngModel)]="form.platform">
                <option value="">Seleccionar...</option>
                @for (p of platforms; track p) {
                  <option [value]="p">{{ p }}</option>
                }
              </select>
            </div>
          </div>

          <!-- Year + Class + Price -->
          <div class="field-row-3">
            <div class="field">
              <label class="field-label">Año</label>
              <input class="game-input" type="number" placeholder="2024" [(ngModel)]="form.year" min="1980" max="2030">
            </div>
            <div class="field">
              <label class="field-label">Clasificación</label>
              <select class="game-input" [(ngModel)]="form.classification">
                <option value="">—</option>
                <option>E (Everyone)</option>
                <option>E10+</option>
                <option>T (Teen)</option>
                <option>M (Mature)</option>
                <option>AO (Adults)</option>
              </select>
            </div>
            <div class="field">
              <label class="field-label">Precio (USD)</label>
              <input class="game-input" type="number" placeholder="59.99" step="0.01" [(ngModel)]="form.price">
            </div>
          </div>

          <!-- Rating -->
          <div class="field">
            <label class="field-label">Tu puntuación</label>
            <div class="stars-row">
              @for (n of [1,2,3,4,5]; track n) {
                <span class="star" [class.active]="n <= form.rating" (click)="form.rating = n">★</span>
              }
            </div>
          </div>

          <!-- Description -->
          <div class="field">
            <label class="field-label">Descripción</label>
            <textarea class="game-input" rows="3" placeholder="Describe brevemente el juego..." [(ngModel)]="form.description" style="resize:vertical"></textarea>
          </div>

          <!-- Status -->
          <div class="field">
            <label class="field-label">Estado</label>
            <div class="status-row">
              @for (s of statusOptions; track s.value) {
                <label class="status-opt">
                  <input type="radio" [value]="s.value" [(ngModel)]="form.status"
                    [style.accent-color]="s.color">
                  <span [style.color]="form.status === s.value ? s.color : '#8FA3C4'">{{ s.label }}</span>
                </label>
              }
            </div>
          </div>

          <!-- Actions -->
          <div class="action-row">
            <button class="btn-plasma" (click)="saveGame()">Guardar Juego</button>
            <button class="btn-neon" (click)="clearForm()">Limpiar</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-inner { max-width: 1280px; margin: 0 auto; padding: 2.5rem 1.5rem; }
    .page-label {
      font-family: 'Barlow Condensed',sans-serif; font-size: 0.75rem;
      letter-spacing: 0.2em; color: #7B2FFF; text-transform: uppercase; margin-bottom: 0.4rem;
    }
    .page-title {
      font-family: 'Bebas Neue',cursive; font-size: 3rem;
      letter-spacing: 0.05em; margin: 0 0 2rem; color: #E2EAF4;
    }
    .plasma-glow { color: #7B2FFF; text-shadow: 0 0 20px rgba(123,47,255,0.9),0 0 40px rgba(123,47,255,0.5); }

    .form-layout { display: grid; grid-template-columns: 1fr 1.5fr; gap: 2rem; align-items: start; }

    /* Preview */
    .preview-card { background: #0D1220; border: 1px solid #243050; border-radius: 6px; overflow: hidden; }
    .cover-preview {
      aspect-ratio: 3/4; display: flex; align-items: center; justify-content: center;
      position: relative; overflow: hidden;
    }
    .cover-grid {
      position: absolute; inset: 0;
      background-image: linear-gradient(rgba(0,229,255,0.04) 1px,transparent 1px),
        linear-gradient(90deg,rgba(0,229,255,0.04) 1px,transparent 1px);
      background-size: 30px 30px; pointer-events: none;
    }
    .cover-text {
      font-family: 'Bebas Neue',cursive; font-size: 2rem; letter-spacing: 0.08em;
      opacity: 0.5; text-align: center; padding: 1rem; z-index: 1; position: relative;
    }
    .cover-empty { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; z-index: 1; }
    .cover-icon { font-size: 3rem; opacity: 0.4; }
    .cover-hint {
      font-family: 'Barlow Condensed',sans-serif; font-size: 0.75rem;
      letter-spacing: 0.15em; text-transform: uppercase; color: #5A6A8A;
    }
    .cover-fade {
      position: absolute; inset: 0;
      background: linear-gradient(180deg,transparent 40%,rgba(8,12,20,0.95) 100%);
    }
    .preview-footer { padding: 1rem; border-top: 1px solid #243050; }
    .preview-title {
      font-family: 'Bebas Neue',cursive; font-size: 1.5rem;
      letter-spacing: 0.05em; color: #E2EAF4; min-height: 2rem;
    }
    .preview-meta {
      font-family: 'Barlow Condensed',sans-serif; font-size: 0.8rem;
      color: #5A6A8A; letter-spacing: 0.08em; text-transform: uppercase; margin-top: 0.25rem;
    }
    .info-tip {
      margin-top: 1rem; background: #0D1220; border: 1px solid #243050;
      border-left: 2px solid #00E5FF; border-radius: 4px; padding: 1rem;
    }
    .tip-label {
      font-family: 'Barlow Condensed',sans-serif; font-size: 0.7rem;
      letter-spacing: 0.15em; color: #00E5FF; text-transform: uppercase; margin-bottom: 0.5rem;
    }
    .tip-text { font-size: 0.8rem; color: #8FA3C4; line-height: 1.6; margin: 0; }

    /* Form card */
    .form-card { background: #0D1220; border: 1px solid #243050; border-radius: 6px; padding: 1.75rem; }
    .field { margin-bottom: 1.25rem; }
    .field-label {
      display: block; font-family: 'Barlow Condensed',sans-serif; font-size: 0.75rem;
      letter-spacing: 0.15em; text-transform: uppercase; color: #8FA3C4; margin-bottom: 0.5rem;
    }
    .field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.25rem; }
    .field-row-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; margin-bottom: 1.25rem; }

    .game-input {
      background: #080C14; border: 1px solid #243050; color: #E2EAF4;
      font-family: 'Barlow',sans-serif; width: 100%; padding: 0.625rem 0.875rem;
      border-radius: 4px; outline: none; font-size: 0.9rem; transition: border-color 0.2s,box-shadow 0.2s;
    }
    .game-input:focus { border-color: #7B2FFF; box-shadow: 0 0 0 3px rgba(123,47,255,0.15); }
    .game-input::placeholder { color: #5A6A8A; }
    select.game-input option { background: #080C14; }

    .stars-row { display: flex; gap: 0.25rem; }
    .star { color: #243050; font-size: 1.4rem; cursor: pointer; transition: color 0.1s; }
    .star.active { color: #FFD700; }
    .star:hover { color: #FFD700; opacity: 0.8; }

    .status-row { display: flex; gap: 1rem; flex-wrap: wrap; }
    .status-opt { display: flex; align-items: center; gap: 0.4rem; cursor: pointer; font-size: 0.85rem; }

    .action-row { display: flex; gap: 0.75rem; margin-top: 0.5rem; }

    .btn-plasma {
      flex: 1; padding: 0.75rem 2rem; border-radius: 4px; font-size: 0.9rem; cursor: pointer;
      background: linear-gradient(135deg,#7B2FFF,#5B1FCC); border: 1px solid #9B5FFF;
      color: white; font-family: 'Barlow Condensed',sans-serif; font-weight: 600;
      letter-spacing: 0.08em; text-transform: uppercase; transition: all 0.2s;
    }
    .btn-plasma:hover { background: linear-gradient(135deg,#9B5FFF,#7B2FFF); box-shadow: 0 0 20px rgba(123,47,255,0.5); }

    .btn-neon {
      padding: 0.75rem 1.25rem; border-radius: 4px; font-size: 0.9rem; cursor: pointer;
      background: transparent; border: 1px solid #00E5FF; color: #00E5FF;
      font-family: 'Barlow Condensed',sans-serif; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase; transition: all 0.2s;
    }
    .btn-neon:hover { background: #00E5FF; color: #080C14; box-shadow: 0 0 20px rgba(0,229,255,0.4); }
  `]
})
export class GameRegisterComponent {
  gameService = inject(GameService);
  toastService = inject(ToastService);
  router = inject(Router);

  readonly platforms = ['PC', 'PS5', 'PS4', 'Xbox Series X', 'Xbox One', 'Nintendo Switch', 'Multip.'];

  readonly statusOptions = [
    { value: 'pendiente'  as GameStatus, label: 'Pendiente',  color: '#FFD700' },
    { value: 'jugando'    as GameStatus, label: 'Jugando',    color: '#00E5FF' },
    { value: 'completado' as GameStatus, label: 'Completado', color: '#39FF5C' },
    { value: 'abandonado' as GameStatus, label: 'Abandonado', color: '#FF4B1F' },
  ];

  form = {
    title: '', developer: '', publisher: '', category: '', platform: '',
    year: undefined as number | undefined, classification: '', price: undefined as number | undefined,
    rating: 0, description: '', status: 'pendiente' as GameStatus,
  };

  get previewMeta(): string {
    return [this.form.developer, this.form.category, this.form.platform]
      .filter(v => !!v).join(' · ') || 'Completa el formulario';
  }

  coverGrad(): string {
    return this.gameService.getCoverGradient(this.form.category);
  }

  coverColor(): string {
    const key = this.gameService.getCatColor(this.form.category);
    return this.gameService.getColor(key).text;
  }

  saveGame(): void {
    const { title, developer, category, platform } = this.form;
    if (!title || !developer || !category || !platform) {
      this.toastService.show('⚠ Completa los campos obligatorios', true);
      return;
    }
    this.gameService.addGame({
      title, developer,
      publisher: this.form.publisher || undefined,
      category, platform,
      year: this.form.year,
      rating: this.form.rating,
      price: this.form.price,
      classification: this.form.classification || undefined,
      description: this.form.description || undefined,
      status: this.form.status,
    });
    this.toastService.show(`✓ "${title}" registrado correctamente`);
    this.clearForm();
    this.router.navigate(['/catalog']);
  }

  clearForm(): void {
    this.form = {
      title: '', developer: '', publisher: '', category: '', platform: '',
      year: undefined, classification: '', price: undefined,
      rating: 0, description: '', status: 'pendiente',
    };
  }
}
