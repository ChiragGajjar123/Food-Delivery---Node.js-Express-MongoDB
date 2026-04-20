import { Injectable, signal } from '@angular/core';
import { User } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSignal = signal<User | null>(null);

  constructor() {
    // Load from local storage on init
    const saved = localStorage.getItem('auth_user');
    if (saved) {
      try {
        this.userSignal.set(JSON.parse(saved));
      } catch(e) {}
    }
  }

  get currentUser() {
    return this.userSignal.asReadonly();
  }

  isLoggedIn() {
    return this.userSignal() !== null;
  }

  async login(email: string, password: string):Promise<void> {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Login failed');
    }
    const user = await res.json();
    this.userSignal.set(user);
    localStorage.setItem('auth_user', JSON.stringify(user));
  }

  async register(name: string, email: string, password: string):Promise<void> {
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Registration failed');
    }
    const user = await res.json();
    this.userSignal.set(user);
    localStorage.setItem('auth_user', JSON.stringify(user));
  }

  logout() {
    this.userSignal.set(null);
    localStorage.removeItem('auth_user');
  }
}
