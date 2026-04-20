import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FoodService } from '../../core/services/food.service';
import { FoodCardComponent } from '../../shared/components/food-card/food-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FoodCardComponent],
  template: `
    <div class="min-h-screen bg-gray-50/50 pt-8 pb-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Hero Section -->
        <div class="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 sm:p-12 mb-12 text-white relative overflow-hidden shadow-2xl shadow-gray-900/20">
          <div class="relative z-10 max-w-2xl">
            <h1 class="text-4xl sm:text-5xl font-black mb-4 leading-tight">
              Craving something <span class="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">delicious?</span>
            </h1>
            <p class="text-gray-300 text-lg mb-8 max-w-lg">
              Get the best food from top restaurants delivered straight to your doorstep in minutes.
            </p>
          </div>
          
          <!-- Decorative UI elements -->
          <div class="absolute right-0 top-0 w-1/2 h-full hidden md:block opacity-20 bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center mask-image-gradient"></div>
          <div class="absolute -bottom-20 -right-20 w-64 h-64 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
          <div class="absolute top-0 right-40 w-72 h-72 bg-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        </div>

        <!-- Filters -->
        <div class="flex items-center gap-3 overflow-x-auto pb-4 mb-8 hide-scrollbar">
          <button 
            *ngFor="let cat of foodService.getCategories()" 
            (click)="selectCategory(cat)"
            [class]="selectedCategory() === cat ? 'bg-gray-900 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'"
            class="px-5 py-2.5 rounded-full font-medium whitespace-nowrap transition-all duration-200">
            {{ cat }}
          </button>
        </div>

        <!-- Loading State -->
        <div *ngIf="foodService.loading()" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <div *ngFor="let i of [1,2,3,4,5,6,7,8]" class="animate-pulse bg-white rounded-3xl p-4 h-80 border border-gray-100">
             <div class="bg-gray-200 rounded-2xl h-48 w-full mb-4"></div>
             <div class="h-6 bg-gray-200 rounded-md w-2/3 mb-2"></div>
             <div class="h-4 bg-gray-200 rounded-md w-full mb-4"></div>
             <div class="mt-auto flex justify-between">
               <div class="h-8 bg-gray-200 rounded-md w-1/4"></div>
               <div class="h-10 bg-gray-200 rounded-full w-10"></div>
             </div>
          </div>
        </div>

        <!-- Food Grid -->
        <div *ngIf="!foodService.loading()" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <app-food-card *ngFor="let food of foodService.foods()" [food]="food"></app-food-card>
        </div>
        
        <!-- Empty State -->
        <div *ngIf="!foodService.loading() && foodService.foods().length === 0" class="text-center py-20">
          <h3 class="text-xl font-bold text-gray-900 mb-2">No food found</h3>
          <p class="text-gray-500">Try selecting a different category.</p>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .hide-scrollbar::-webkit-scrollbar { display: none; }
    .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    .mask-image-gradient { -webkit-mask-image: linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%); mask-image: linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%); }
  `]
})
export class HomeComponent implements OnInit {
  foodService = inject(FoodService);
  selectedCategory = signal<string>('All');

  ngOnInit() {
    this.foodService.fetchFoods();
  }

  selectCategory(category: string) {
    this.selectedCategory.set(category);
    this.foodService.fetchFoods(category);
  }
}
