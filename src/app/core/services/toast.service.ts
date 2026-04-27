import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ToastService {

  toasts = signal<string[]>([]);

  show(msg: string) {
    this.toasts.update(t => [...t, msg]);

    setTimeout(() => {
      this.toasts.update(t => t.slice(1));
    }, 3000);
  }
}
