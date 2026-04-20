import { Injectable, signal, inject } from '@angular/core';
import { User } from '../models/models';
import { CartService } from './cart.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSignal = signal<User | null>(null);
  private cartService = inject(CartService);

  constructor() {
    // Load from local storage on init
    const saved = localStorage.getItem('auth_user');
    if (saved) {
      try {
        const user = JSON.parse(saved);
        this.userSignal.set(user);
        // Load user's cart from server
        this.cartService.bindUser(user.id || user._id || user.email);
      } catch(e) {}
    } else {
      // No user logged in, ensure cart is initialized from localStorage
      this.cartService.bindUser(null);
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
    await this.cartService.bindUser(user.id || user._id || user.email);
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
    await this.cartService.bindUser(user.id || user._id || user.email);
  }

  logout() {
    this.userSignal.set(null);
    localStorage.removeItem('auth_user');
    this.cartService.bindUser(null);
  }
}
