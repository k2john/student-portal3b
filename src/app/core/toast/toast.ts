import { Component } from '@angular/core';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    <div class="fixed bottom-5 right-5 space-y-2 z-50">
      @for (msg of toast.toasts(); track msg) {
        <div
          class="bg-white/10 backdrop-blur-lg border border-white/20
                 text-white px-5 py-3 rounded-xl shadow-xl
                 animate-slideIn"
        >
          {{ msg }}
        </div>
      }
    </div>
  `,
  styles: [`
    .animate-slideIn {
      animation: slideIn 0.3s ease;
    }

    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `]
})
export class Toast {
  constructor(public toast: ToastService) {}
}
