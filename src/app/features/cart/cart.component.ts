import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50 pt-10 pb-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl font-black text-gray-900 mb-8">Your Cart</h1>
        
        <div *ngIf="cartService.cart().length === 0" class="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100">
          <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h2 class="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p class="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <a routerLink="/" class="bg-gray-900 text-white font-bold py-3 px-8 rounded-full hover:bg-red-500 transition-colors">
            Browse Menu
          </a>
        </div>

        <div *ngIf="cartService.cart().length > 0" class="flex flex-col gap-6">
          <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <!-- Items list -->
            <div class="flex flex-col gap-6 divide-y divide-gray-100">
              <div *ngFor="let item of cartService.cart()" class="flex items-center gap-4 pt-6 first:pt-0">
                <img [src]="item.food.imageUrl" [alt]="item.food.name" class="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-2xl">
                
                <div class="flex-grow">
                  <h3 class="text-lg font-bold text-gray-900">{{ item.food.name }}</h3>
                  <p class="text-gray-500 text-sm hidden sm:block">{{ item.food.category }}</p>
                  <div class="text-red-500 font-bold mt-1">\${{ item.food.price.toFixed(2) }}</div>
                </div>

                <!-- Quantity Controls -->
                <div class="flex items-center gap-3 bg-gray-50 rounded-full px-3 py-1 border border-gray-200">
                  <button (click)="decrease(item)" class="text-gray-500 hover:text-black font-bold text-xl px-2">−</button>
                  <span class="w-4 text-center font-semibold text-gray-900">{{ item.quantity }}</span>
                  <button (click)="increase(item)" class="text-gray-500 hover:text-black font-bold text-xl px-2">+</button>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Summary/Total -->
          <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div class="flex justify-between items-center mb-6">
              <span class="text-gray-500 font-medium">Subtotal</span>
              <span class="text-xl font-bold text-gray-900">\${{ cartService.cartTotal().toFixed(2) }}</span>
            </div>
            <a routerLink="/checkout" class="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-red-500 transition-colors block text-center shadow-lg hover:shadow-red-500/20">
              Proceed to Checkout
            </a>
          </div>
        </div>

      </div>
    </div>
  `
})
export class CartComponent {
  cartService = inject(CartService);

  increase(item: any) {
    this.cartService.updateQuantity(item.food._id, item.quantity + 1);
  }

  decrease(item: any) {
    this.cartService.updateQuantity(item.food._id, item.quantity - 1);
  }
}
