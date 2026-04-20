import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <header class="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        <!-- Logo -->
        <a routerLink="/" class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 to-red-500 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span class="text-xl font-bold text-gray-900 tracking-tight">Crave<span class="text-red-500">Bite</span></span>
        </a>

        <!-- Navigation -->
        <nav class="flex items-center gap-6">
          
          <a routerLink="/cart" class="relative group flex items-center gap-1 text-gray-600 hover:text-red-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span *ngIf="cartService.cartCount() > 0" class="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center shadow-md border-2 border-white">
              {{ cartService.cartCount() }}
            </span>
          </a>

          <ng-container *ngIf="authService.isLoggedIn(); else loggedOut">
            <div class="flex items-center gap-4 border-l border-gray-200 pl-4">
              <span class="text-sm font-medium text-gray-700">Hi, {{ authService.currentUser()?.name }}</span>
              <button (click)="authService.logout()" class="text-sm font-medium text-gray-500 hover:text-red-500 transition-colors cursor-pointer">
                Logout
              </button>
            </div>
          </ng-container>

          <ng-template #loggedOut>
            <div class="flex items-center gap-3 border-l border-gray-200 pl-4">
              <a routerLink="/login" class="text-sm font-medium text-gray-600 hover:text-gray-900">Sign in</a>
              <a routerLink="/login" class="text-sm font-medium bg-gray-900 text-white px-4 py-2 rounded-full hover:bg-gray-800 transition-colors shadow-sm">
                Sign up
              </a>
            </div>
          </ng-template>

        </nav>
      </div>
    </header>
  `
})
export class HeaderComponent {
  authService = inject(AuthService);
  cartService = inject(CartService);
}
