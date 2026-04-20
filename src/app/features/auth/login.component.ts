import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
        
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 text-red-500 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h2 class="text-3xl font-black text-gray-900">{{ isLogin() ? 'Welcome back' : 'Create an account' }}</h2>
          <p class="text-gray-500 mt-2">{{ isLogin() ? 'Sign in to access your orders and settings' : 'Sign up to start ordering delicious food' }}</p>
        </div>

        <form (ngSubmit)="onSubmit()" class="space-y-5">
          <!-- Name Field for Register -->
          <div *ngIf="!isLogin()">
            <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input type="text" [(ngModel)]="name" name="name" required
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all"
              placeholder="John Doe">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input type="email" [(ngModel)]="email" name="email" required
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all"
              placeholder="you@email.com">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" [(ngModel)]="password" name="password" required
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all"
              placeholder="••••••••">
          </div>

          <!-- Error Alert -->
          <div *ngIf="errorMessage()" class="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium">
            {{ errorMessage() }}
          </div>

          <button type="submit" [disabled]="loading()"
            class="w-full bg-gray-900 text-white font-bold py-3.5 rounded-xl hover:bg-red-500 transition-colors disabled:opacity-50 flex justify-center items-center">
            <span *ngIf="!loading()">{{ isLogin() ? 'Sign In' : 'Create Account' }}</span>
            <svg *ngIf="loading()" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </button>
        </form>

        <div class="mt-8 text-center pt-6 border-t border-gray-100">
          <p class="text-sm text-gray-600">
            {{ isLogin() ? "Don't have an account?" : "Already have an account?" }}
            <button type="button" (click)="toggleMode()" class="font-bold text-red-500 hover:text-red-600 cursor-pointer">
              {{ isLogin() ? 'Sign up' : 'Sign in' }}
            </button>
          </p>
        </div>

      </div>
    </div>
  `
})
export class LoginComponent {
  authService = inject(AuthService);
  router = inject(Router);

  isLogin = signal(true);
  loading = signal(false);
  errorMessage = signal('');

  name = '';
  email = '';
  password = '';

  toggleMode() {
    this.isLogin.set(!this.isLogin());
    this.errorMessage.set('');
  }

  async onSubmit() {
    this.loading.set(true);
    this.errorMessage.set('');
    try {
      if (this.isLogin()) {
        await this.authService.login(this.email, this.password);
      } else {
        await this.authService.register(this.name, this.email, this.password);
      }
      this.router.navigate(['/']); // redirect to home on success
    } catch(e: any) {
      this.errorMessage.set(e.message);
    } finally {
      this.loading.set(false);
    }
  }
}
