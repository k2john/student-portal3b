import { Injectable, signal } from '@angular/core';

interface User {
  username: string;
  role: 'user' | 'admin';
}

interface Credential {
  username: string;
  password: string;
  role: 'user' | 'admin';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private user = signal<User | null>(null);

  // ✅ properly typed credentials (fixes your error)
  private credentials: Credential[] = [
    { username: 'user', password: '1234', role: 'user' },
    { username: 'admin', password: 'admin123', role: 'admin' }
  ];

  login(username: string, password: string): boolean {
    const found = this.credentials.find(
      u => u.username === username && u.password === password
    );

    if (found) {
      this.user.set({
        username: found.username,
        role: found.role
      });
      return true;
    }

    return false;
  }

  logout() {
    this.user.set(null);
  }

  isLoggedIn(): boolean {
    return this.user() !== null;
  }

  isAdmin(): boolean {
    return this.user()?.role === 'admin';
  }

  getUser(): User | null {
    return this.user();
  }
}