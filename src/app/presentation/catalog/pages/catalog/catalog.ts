import { Component, computed, inject, signal } from '@angular/core';
import { GameService } from '../../../../services/game.service';
import { FormsModule } from '@angular/forms';
import { GameCardComponent } from '../../../../components/game-card/game-card.component';
import { Hero } from '../../components/hero/hero';
import { Category } from '../../../../core/interfaces/category.inteface';
import { Platform } from '../../../../core/interfaces/platform.interface';
import { Filter } from '../../../../core/interfaces/filter.interface';

@Component({
  selector: 'app-catalog',
  imports: [FormsModule, GameCardComponent, Hero],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog {

  gameService = inject(GameService);

  searchQuery = signal('');
  filterCat = signal('');
  filterPlat = signal('');

  categories: Category[] = [
    { id: 1, name: 'Acción', description: 'Juegos centrados en reflejos y combate.', color: 'ember' },
    { id: 2, name: 'RPG', description: 'Juegos de rol con narrativa y progresión.', color: 'plasma' },
    { id: 3, name: 'Estrategia', description: 'Toma de decisiones y planificación táctica.', color: 'pulse' },
    { id: 4, name: 'Aventura', description: 'Exploración y resolución de puzzles.', color: 'neon' },
    { id: 5, name: 'Terror', description: 'Survival horror y atmósferas oscuras.', color: 'gold' },
    { id: 6, name: 'Deportes', description: 'Simulaciones deportivas competitivas.', color: 'neon' },
    { id: 7, name: 'Simulación', description: 'Mundos y sistemas simulados en detalle.', color: 'plasma' },
    { id: 8, name: 'Indie', description: 'Títulos independientes y experimentales.', color: 'pulse' },
  ];

  platforms: Platform[] = [
    { id: 1, name: 'PC' },
    { id: 2, name: 'PS5' },
    { id: 3, name: 'PS4' },
    { id: 4, name: 'Xbox' },
    { id: 5, name: 'Switc' },
  ];

  filtered = computed(() => {
    const q = this.searchQuery().toLowerCase();
    const cat = this.filterCat();
    const plat = this.filterPlat();
    return this.gameService.games().filter(g =>
      (!q || g.title.toLowerCase().includes(q) || g.developer.toLowerCase().includes(q)) &&
      (!cat || g.category === cat) &&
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


  //New

  onFilter(filterValues: Filter){
    console.log(filterValues);
  }

}
