import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { ToastService } from '../../core/services/toast.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
  <div class="min-h-screen flex items-center justify-center relative overflow-hidden bg-black">

    <!--Background -->
    <div class="absolute inset-0">
      <div class="absolute w-[500px] h-[500px] bg-purple-600 rounded-full blur-3xl opacity-30 top-[-100px] left-[-100px] animate-pulse"></div>
      <div class="absolute w-[400px] h-[400px] bg-blue-500 rounded-full blur-3xl opacity-30 bottom-[-100px] right-[-100px] animate-pulse"></div>
    </div>

    <!--Login Card -->
    <div class="relative z-10 w-full max-w-md p-8 rounded-3xl
                bg-white/10 backdrop-blur-xl border border-white/20
                shadow-2xl text-white">

      <!-- Title -->
      <div class="text-center mb-6">
        <div class="text-4xl mb-2"></div>
        <h2 class="text-3xl font-bold tracking-wide">Welcome Back</h2>
        <p class="text-sm text-gray-300">Login to your account</p>
      </div>

      <!-- Form -->
      <form (ngSubmit)="onLogin()" class="space-y-5">

        <div>
          <label class="text-xs text-gray-300">Username</label>
          <input
            type="text"
            [(ngModel)]="username"
            name="username"
            required
            placeholder="Enter username"
            class="w-full mt-1 px-4 py-2 rounded-xl
                   bg-white/10 border border-white/20
                   focus:ring-2 focus:ring-purple-400 outline-none"
          />
        </div>

        <div>
          <label class="text-xs text-gray-300">Password</label>
          <input
            type="password"
            [(ngModel)]="password"
            name="password"
            required
            placeholder="Enter password"
            class="w-full mt-1 px-4 py-2 rounded-xl
                   bg-white/10 border border-white/20
                   focus:ring-2 focus:ring-purple-400 outline-none"
          />
        </div>

        <button
          type="submit"
          class="w-full py-2.5 rounded-xl font-semibold
                 bg-gradient-to-r from-purple-500 to-blue-500
                 hover:scale-[1.03] active:scale-95 transition-all shadow-lg">
          🔐 Login
        </button>

      </form>

      <!-- Divider -->
      <div class="flex items-center gap-2 my-5 text-gray-400 text-xs">
        <div class="flex-1 h-px bg-gray-600"></div>
        QUICK LOGIN
        <div class="flex-1 h-px bg-gray-600"></div>
      </div>

      <!-- SMART ACCOUNT CARDS -->
      <div class="space-y-3 text-xs">

        @for (acc of accounts; track acc.label) {
          <div
            (click)="quickLogin(acc)"
            class="cursor-pointer p-3 rounded-xl border transition-all
                   hover:bg-white/20 hover:scale-[1.02]"
            [class.bg-white/20]="selectedAccount === acc.label"
            [class.border-white/40]="selectedAccount === acc.label"
            [class.border-white/10]="selectedAccount !== acc.label"
          >

            <div class="flex justify-between items-center">
              <span class="font-semibold">
                {{ acc.icon }} {{ acc.label }}
              </span>

              <span class="text-gray-300 text-[10px]">
                Click to autofill
              </span>
            </div>

            <!-- credentials -->
            <div class="mt-1 text-gray-400 text-[10px]">
              Username: <span class="text-white">{{ acc.username }}</span> |
              Password: <span class="text-white">{{ acc.password }}</span>
            </div>

          </div>
        }

      </div>

    </div>
  </div>
  `
})
export class Login {

  username = '';
  password = '';


  accounts = [
    {
      label: 'User',
      username: 'user',
      password: '1234',
      icon: '👤'
    },
    {
      label: 'Admin',
      username: 'admin',
      password: 'admin123',
      icon: '👑'
    }
  ];

  selectedAccount: string | null = null;

  constructor(
    private auth: AuthService,
    private router: Router,
    private toast: ToastService
  ) {}

  onLogin() {
    const success = this.auth.login(this.username, this.password);

    if (!success) {
      this.toast.show('❌ Invalid credentials');
      return;
    }

    const user = this.auth.getUser();

    this.toast.show(`👋 Welcome ${user?.username}`);

    this.router.navigate([
      user?.role === 'admin' ? '/admin' : '/dashboard'
    ]);
  }

  quickLogin(acc: any) {
    this.username = acc.username;
    this.password = acc.password;
    this.selectedAccount = acc.label;

    this.toast.show(`⚡ ${acc.label} credentials loaded`);

  }
}
