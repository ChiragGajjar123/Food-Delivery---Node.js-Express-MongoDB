import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FoodItem } from '../../../core/models/models';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-food-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="group bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full relative overflow-hidden">
      
      <!-- Image Container -->
      <div class="relative w-full h-48 rounded-2xl overflow-hidden mb-4">
        <img [src]="food.imageUrl" [alt]="food.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
        
        <!-- Category Badge -->
        <div class="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-800 shadow-sm">
          {{ food.category }}
        </div>
      </div>

      <!-- Content -->
      <div class="flex-grow flex flex-col">
        <div class="flex justify-between items-start mb-2">
          <h3 class="text-lg font-bold text-gray-900 leading-tight">{{ food.name }}</h3>
          <div class="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span class="text-sm font-semibold text-gray-700">{{ food.rating }}</span>
          </div>
        </div>
        
        <p class="text-sm text-gray-500 line-clamp-2 mb-4">{{ food.description }}</p>
        
        <!-- Footer -->
        <div class="mt-auto flex items-center justify-between">
          <div class="text-xl font-black text-gray-900">
            <span class="text-sm text-gray-500 font-medium mr-1">$</span>{{ food.price.toFixed(2) }}
          </div>
          
          <button (click)="addToCart()" class="bg-gray-900 text-white p-3 rounded-full hover:bg-red-500 hover:shadow-lg hover:shadow-red-500/30 transition-all active:scale-95 group/btn">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 transform group-hover/btn:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  `
})
export class FoodCardComponent {
  @Input({ required: true }) food!: FoodItem;
  
  cartService = inject(CartService);

  addToCart() {
    this.cartService.addToCart(this.food);
  }
}
