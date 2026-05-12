import { Component, inject } from '@angular/core';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    @let t = toastService.toast();
    <div class="toast" [class.show]="t.visible" [class.error]="t.isError">
      {{ t.text }}
    </div>
  `,
  styles: [`
    .toast {
      position: fixed; bottom: 2rem; right: 2rem;
      background: #141B2D; border: 1px solid #39FF5C;
      color: #39FF5C; font-family: 'Barlow Condensed', sans-serif;
      font-weight: 600; letter-spacing: 0.08em;
      padding: 0.75rem 1.25rem; border-radius: 4px;
      box-shadow: 0 0 20px rgba(57,255,92,0.3);
      transform: translateY(100px); opacity: 0;
      transition: all 0.3s; z-index: 1000;
      pointer-events: none;
    }
    .toast.show { transform: translateY(0); opacity: 1; }
    .toast.error {
      border-color: #FF4B1F; color: #FF4B1F;
      box-shadow: 0 0 20px rgba(255,75,31,0.3);
    }
  `]
})
export class ToastComponent {
  toastService = inject(ToastService);
}
