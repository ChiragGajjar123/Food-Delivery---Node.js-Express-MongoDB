import { Injectable, signal, computed } from '@angular/core';
import { FoodItem, CartItem } from '../models/models';

const API_URL = 'http://localhost:5000/api/cart';
const LOCAL_STORAGE_KEY = 'anonymous_cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSignal = signal<CartItem[]>([]);
  public cart = this.cartSignal.asReadonly();
  private currentUserId: string | null = null;

  public cartCount = computed(() => {
    return this.cartSignal().reduce((acc, item) => acc + item.quantity, 0);
  });

  public cartTotal = computed(() => {
    return this.cartSignal().reduce((acc, item) => acc + (item.food.price * item.quantity), 0);
  });

  constructor() {
    // Only load cart from localStorage if user is truly anonymous (no auth user in localStorage)
    const authUser = localStorage.getItem('auth_user');
    if (!authUser) {
      this.loadCartFromLocalStorage();
    }
  }

  /** Load cart from localStorage for anonymous users */
  private loadCartFromLocalStorage() {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const items: CartItem[] = JSON.parse(saved);
        this.cartSignal.set(items);
      }
    } catch (e) {
      console.error('Failed to load cart from localStorage', e);
    }
  }

  /** Save cart to localStorage for anonymous users */
  private saveCartToLocalStorage() {
    try {
      const items = this.cartSignal();
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }

  /** Clear cart from localStorage */
  private clearCartFromLocalStorage() {
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch (e) {
      console.error('Failed to clear cart from localStorage', e);
    }
  }

  /** Called by AuthService when user logs in, registers, or on app init */
  async bindUser(userId: string | null) {
    this.currentUserId = userId;
    if (userId) {
      // User logged in: fetch their server cart (don't merge with localStorage)
      this.cartSignal.set([]); // Clear current cart first
      await this.fetchCartFromServer();
      this.clearCartFromLocalStorage(); // Clear any leftover localStorage
    } else {
      // User logged out: clear cart and localStorage
      this.cartSignal.set([]);
      this.clearCartFromLocalStorage();
    }
  }

  
  /** Fetch cart from backend */
  private async fetchCartFromServer() {
    if (!this.currentUserId) return;
    try {
      const res = await fetch(`${API_URL}/${this.currentUserId}`);
      if (res.ok) {
        const items: CartItem[] = await res.json();
        this.cartSignal.set(items);
      }
    } catch (e) {
      console.error('Failed to fetch cart from server', e);
    }
  }

  /** Save cart to backend or localStorage */
  private async saveCartToServer() {
    if (this.currentUserId) {
      // Save to server for authenticated users
      try {
        const items = this.cartSignal().map(i => ({
          foodId: i.food._id,
          quantity: i.quantity
        }));
        await fetch(`${API_URL}/${this.currentUserId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items })
        });
      } catch (e) {
        console.error('Failed to save cart to server', e);
      }
    } else {
      // Only save to localStorage for truly anonymous users (not logged out users)
      // Check if there's no user in localStorage auth
      const authUser = localStorage.getItem('auth_user');
      if (!authUser) {
        this.saveCartToLocalStorage();
      }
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
    this.saveCartToServer();
  }

  removeFromCart(foodId: string) {
    this.cartSignal.set(this.cartSignal().filter(i => i.food._id !== foodId));
    this.saveCartToServer();
  }

  updateQuantity(foodId: string, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(foodId);
      return;
    }
    this.cartSignal.set(this.cartSignal().map(i => i.food._id === foodId ? { ...i, quantity } : i));
    this.saveCartToServer();
  }

  clearCart() {
    this.cartSignal.set([]);
    if (this.currentUserId) {
      this.saveCartToServer();
    } else {
      // Only clear localStorage if user is truly anonymous
      const authUser = localStorage.getItem('auth_user');
      if (!authUser) {
        this.clearCartFromLocalStorage();
      }
    }
  }
}
