import { Injectable, signal } from '@angular/core';
import { ToastMessage } from '../../core/interfaces/toast.interface';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  readonly toast = signal<ToastMessage>({ text: '', isError: false, visible: false });

  show(text: string, isError = false): void {
    this.toast.set({ text, isError, visible: true });
    setTimeout(() => this.toast.update(t => ({ ...t, visible: false })), 3000);
  }
}
