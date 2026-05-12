import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  text: string;
  isError: boolean;
  visible: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toast = signal<ToastMessage>({ text: '', isError: false, visible: false });

  show(text: string, isError = false): void {
    this.toast.set({ text, isError, visible: true });
    setTimeout(() => this.toast.update(t => ({ ...t, visible: false })), 3000);
  }
}
