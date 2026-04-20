import { Injectable, signal } from '@angular/core';
import { FoodItem } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class FoodService {
  
  private foodsSignal = signal<FoodItem[]>([]);
  public foods = this.foodsSignal.asReadonly();
  public loading = signal<boolean>(false);

  async fetchFoods(category?: string) {
    this.loading.set(true);
    try {
      let url = 'http://localhost:5000/api/foods';
      if (category && category !== 'All') {
        url += `?category=${category}`;
      }
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to load foods');
      const data = await res.json();
      this.foodsSignal.set(data);
    } catch (e) {
      console.error(e);
      this.foodsSignal.set([]);
    } finally {
      this.loading.set(false);
    }
  }

  // Categories list for simplicity
  getCategories(): string[] {
    return ['All', 'Fast Food', 'Pizza', 'Healthy', 'Mexican', 'Asian', 'Dessert'];
  }
}
