import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  template: `
  <div class="flex min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white relative">

    <!-- 🌌 Glow Background Effect -->
    <div class="absolute inset-0">
      <div class="absolute w-[400px] h-[400px] bg-cyan-500/20 blur-3xl top-0 left-0"></div>
      <div class="absolute w-[400px] h-[400px] bg-purple-500/20 blur-3xl bottom-0 right-0"></div>
    </div>

    <!-- SIDEBAR -->
    <aside class="relative z-10 w-64 bg-white/5 backdrop-blur-xl border-r border-white/10 p-6 hidden md:block">

      <h2 class="text-xl font-bold text-cyan-400 mb-6">User Panel</h2>

      <nav class="space-y-3">

        <button class="w-full text-left px-4 py-2 rounded-lg bg-cyan-400/10 text-cyan-300 border border-cyan-400/20">
          Home
        </button>

        <button class="w-full text-left px-4 py-2 rounded-lg hover:bg-white/10 transition">
          Tasks
        </button>

        <button class="w-full text-left px-4 py-2 rounded-lg hover:bg-white/10 transition">
          Profile
        </button>

      </nav>
    </aside>

    <!-- MAIN -->
    <main class="relative z-10 flex-1 p-6">

      <!-- HEADER -->
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold">Dashboard</h1>

        <div class="flex items-center gap-3">
          <span class="text-gray-300">{{ auth.getUser()?.username }}</span>
          <img src="menguis.jpg" class="w-10 h-10 rounded-full border border-cyan-400"/>
        </div>
      </div>

      <!-- CARDS -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <div class="bg-white/5 backdrop-blur-lg border border-white/10 p-5 rounded-2xl shadow-lg hover:scale-[1.02] transition">
          <h3 class="text-sm text-gray-400">Tasks</h3>
          <p class="text-2xl font-bold text-cyan-400">12</p>
        </div>

        <div class="bg-white/5 backdrop-blur-lg border border-white/10 p-5 rounded-2xl shadow-lg hover:scale-[1.02] transition">
          <h3 class="text-sm text-gray-400">Completed</h3>
          <p class="text-2xl font-bold text-green-400">8</p>
        </div>

        <div class="bg-white/5 backdrop-blur-lg border border-white/10 p-5 rounded-2xl shadow-lg hover:scale-[1.02] transition">
          <h3 class="text-sm text-gray-400">Pending</h3>
          <p class="text-2xl font-bold text-pink-400">4</p>
        </div>

      </div>

      <!-- ACTIONS -->
      <div class="flex gap-3 flex-wrap">

        <button (click)="goAdmin()"
          class="bg-gradient-to-r from-cyan-400 to-blue-500 text-black px-4 py-2 rounded-xl font-semibold hover:scale-105 transition">
          Admin Page
        </button>

        <button (click)="logout()"
          class="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-xl font-semibold hover:scale-105 transition">
          Logout
        </button>

      </div>

    </main>
  </div>
  `
})
export class Dashboard {

  constructor(
    public auth: AuthService,
    private router: Router
  ) {}

  goAdmin() {
    this.router.navigate(['/admin']);
  }

  logout() {
    this.router.navigate(['/login']);
  }
}
