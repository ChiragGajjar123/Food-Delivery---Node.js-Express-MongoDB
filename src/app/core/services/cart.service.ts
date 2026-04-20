import { Injectable, signal, computed } from '@angular/core';
import { FoodItem, CartItem } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSignal = signal<CartItem[]>([]);
  public cart = this.cartSignal.asReadonly();

  public cartCount = computed(() => {
    return this.cartSignal().reduce((acc, item) => acc + item.quantity, 0);
  });

  public cartTotal = computed(() => {
    return this.cartSignal().reduce((acc, item) => acc + (item.food.price * item.quantity), 0);
  });

  constructor() {
    const saved = localStorage.getItem('cart');
    if (saved) {
      try {
        this.cartSignal.set(JSON.parse(saved));
      } catch(e) {}
    }
  }

  addToCart(food: FoodItem) {
    const items = this.cartSignal();
    const existing = items.find(i => i.food._id === food._id);
    if (existing) {
      this.cartSignal.set(items.map(i => i.food._id === food._id ? { ...i, quantity: i.quantity + 1 } : i));
    } else {
      this.cartSignal.set([...items, { food, quantity: 1 }]);
    }
    this.saveCart();
  }

  removeFromCart(foodId: string) {
    this.cartSignal.set(this.cartSignal().filter(i => i.food._id !== foodId));
    this.saveCart();
  }

  updateQuantity(foodId: string, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(foodId);
      return;
    }
    this.cartSignal.set(this.cartSignal().map(i => i.food._id === foodId ? { ...i, quantity } : i));
    this.saveCart();
  }

  clearCart() {
    this.cartSignal.set([]);
    this.saveCart();
  }

  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartSignal()));
  }
}
