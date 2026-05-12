import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { Toast } from './shared/components/toast/toast';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Toast],
  template: `
    <app-navbar />
    <main>
      <router-outlet />
    </main>
    <app-toast />
  `,
  styles: [`
    main { min-height: calc(100vh - 65px); }
  `]
})
export class AppComponent {}
