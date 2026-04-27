import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  standalone: true,
  template: `
  <div class="flex min-h-screen bg-gray-950 text-white">

    <!-- SIDEBAR -->
    <aside class="w-64 bg-black/40 backdrop-blur-xl border-r border-gray-800 p-6 hidden md:block">
      <h2 class="text-2xl font-bold text-yellow-400 mb-8">Admin</h2>

      <nav class="space-y-3">
        <button class="w-full text-left px-4 py-2 rounded-lg bg-yellow-500/10 text-yellow-300">Dashboard</button>
        <button class="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-800">Users</button>
        <button class="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-800">Reports</button>
      </nav>
    </aside>

    <!-- MAIN -->
    <main class="flex-1 p-6">

      <!-- HEADER -->
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold">Admin Dashboard</h1>
        <div class="flex items-center gap-3">
          <span class="text-gray-400">{{ auth.getUser()?.username }}</span>
          <img src="/menguis.jpg" class="w-10 h-10 rounded-full border-2 border-yellow-400"/>
        </div>
      </div>

      <!-- STATS -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <div class="bg-gradient-to-br from-yellow-500 to-orange-500 p-5 rounded-2xl shadow-lg">
          <h3 class="text-sm opacity-80">Total Users</h3>
          <p class="text-3xl font-bold">1,240</p>
        </div>

        <div class="bg-gradient-to-br from-purple-500 to-indigo-500 p-5 rounded-2xl shadow-lg">
          <h3 class="text-sm opacity-80">Active Sessions</h3>
          <p class="text-3xl font-bold">312</p>
        </div>

        <div class="bg-gradient-to-br from-green-500 to-emerald-500 p-5 rounded-2xl shadow-lg">
          <h3 class="text-sm opacity-80">Revenue</h3>
          <p class="text-3xl font-bold">8,430</p>
        </div>

      </div>

      <!-- ACTIVITY -->
      <div class="bg-gray-900/60 border border-gray-800 rounded-2xl p-5 mb-6">
        <h3 class="font-semibold mb-3">📊 Recent Activity</h3>

        <ul class="space-y-2 text-gray-400 text-sm">
          <li>✅ New user registered</li>
          <li>📦 System updated</li>
          <li>⚠️ Server warning detected</li>
        </ul>
      </div>

      <!-- ACTIONS -->
      <div class="flex gap-3 flex-wrap">

        <button (click)="simulateUser()"
          class="bg-yellow-500 text-black px-4 py-2 rounded-xl hover:scale-105">
          Switch to User
        </button>

        <button (click)="logout()"
          class="bg-red-500 px-4 py-2 rounded-xl hover:scale-105">
          Logout
        </button>

      </div>

    </main>
  </div>
  `
})
export class Admin {
  constructor(
    public auth: AuthService,
    private router: Router,
    private toast: ToastService
  ) {}

  goDashboard() {
    this.router.navigate(['/dashboard']);
  }

  simulateUser() {
    this.toast.show('Switched view to user dashboard');
    this.router.navigate(['/dashboard']);
  }

  logout() {
    this.auth.logout();
    this.toast.show('Logged out successfully');
    this.router.navigate(['/login']);
  }
}
