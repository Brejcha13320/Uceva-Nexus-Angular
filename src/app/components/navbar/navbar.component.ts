import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="navbar-root">
      <div class="navbar-inner">

        <!-- Logo -->
        <a routerLink="/catalog" class="logo-wrap">
          <div class="logo-hex">
            <div class="logo-hex-inner"></div>
          </div>
          <span class="logo-text">NEXUS<span class="logo-accent">VAULT</span></span>
        </a>

        <!-- Nav -->
        <nav class="nav-links">
          <a routerLink="/catalog" routerLinkActive="active" class="nav-item">
            ▦ Catálogo
          </a>
          <a routerLink="/register" routerLinkActive="active" class="nav-item">
            + Registrar
          </a>
          <a routerLink="/categories" routerLinkActive="active" class="nav-item">
            ⊞ Categorías
          </a>
        </nav>

        <!-- Right -->
        <div class="nav-right">
          <span class="game-count-label">{{ gameService.gameCount() }} juegos</span>
          <div class="divider"></div>
          <div class="avatar">P1</div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .navbar-root {
      background: #0D1220;
      border-bottom: 1px solid #243050;
      position: sticky; top: 0; z-index: 100;
    }
    .navbar-inner {
      max-width: 1280px; margin: 0 auto;
      padding: 0 1.5rem;
      display: flex; align-items: center; gap: 2rem;
    }
    .logo-wrap {
      display: flex; align-items: center; gap: 0.75rem;
      padding: 1rem 0; text-decoration: none;
    }
    .logo-hex {
      width: 32px; height: 32px; background: #00E5FF;
      clip-path: polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%);
      display: flex; align-items: center; justify-content: center;
    }
    .logo-hex-inner {
      width: 14px; height: 14px; background: #080C14;
      clip-path: polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%);
    }
    .logo-text {
      font-family: 'Bebas Neue', cursive; font-size: 1.5rem;
      letter-spacing: 0.12em; color: #E2EAF4;
    }
    .logo-accent { color: #00E5FF; }
    .nav-links {
      display: flex; gap: 0; margin-left: 1rem;
    }
    .nav-item {
      font-family: 'Barlow Condensed', sans-serif; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase; font-size: 0.85rem;
      padding: 0.5rem 1rem; border-bottom: 2px solid transparent;
      color: #5A6A8A; text-decoration: none; transition: all 0.2s;
    }
    .nav-item:hover { color: #00E5FF; }
    .nav-item.active { color: #00E5FF; border-bottom-color: #00E5FF; }
    .nav-right {
      margin-left: auto; display: flex; align-items: center; gap: 1rem;
    }
    .game-count-label {
      font-family: 'Barlow Condensed', sans-serif; font-size: 0.75rem;
      letter-spacing: 0.1em; color: #5A6A8A; text-transform: uppercase;
    }
    .divider { width: 1px; height: 20px; background: #243050; }
    .avatar {
      width: 32px; height: 32px; background: #7B2FFF33;
      border: 1px solid #7B2FFF; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-family: 'Barlow Condensed', sans-serif; font-size: 0.75rem;
      color: #9B5FFF; font-weight: 700;
    }
  `]
})
export class NavbarComponent {
  gameService = inject(GameService);
}
