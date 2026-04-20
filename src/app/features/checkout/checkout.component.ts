import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 pt-10 pb-20">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="mb-8 flex items-center justify-between">
          <h1 class="text-3xl font-black text-gray-900">Checkout</h1>
          <div class="text-xl font-bold text-gray-400">
            Total: <span class="text-gray-900">\${{ cartService.cartTotal().toFixed(2) }}</span>
          </div>
        </div>

        <div *ngIf="orderSuccess()" class="bg-green-500 text-white p-8 rounded-3xl shadow-lg text-center">
          <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 class="text-3xl font-bold mb-2">Order Confirmed!</h2>
          <p class="text-green-100 mb-6">Your delicious food is being prepared and will be delivered soon.</p>
          <button (click)="goToHome()" class="bg-white text-green-600 font-bold py-3 px-8 rounded-full hover:bg-green-50 transition-colors shadow-sm">
            Back to Home
          </button>
        </div>

        <form *ngIf="!orderSuccess()" (ngSubmit)="placeOrder()" class="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-6">
          
          <div *ngIf="errorMessage()" class="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium border border-red-100">
            {{ errorMessage() }}
          </div>

          <div>
            <h3 class="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span class="bg-gray-100 text-gray-600 rounded-full w-8 h-8 flex items-center justify-center text-sm">1</span>
              Delivery Address
            </h3>
            <textarea [(ngModel)]="address" name="address" required rows="3"
              class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all resize-none"
              placeholder="123 Main St, Apt 4B, City, Country"></textarea>
          </div>

          <hr class="border-gray-100">

          <div>
            <h3 class="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span class="bg-gray-100 text-gray-600 rounded-full w-8 h-8 flex items-center justify-center text-sm">2</span>
              Payment details
            </h3>
            
            <div class="space-y-4">
              <label class="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:border-gray-300 transition-colors" [class.border-gray-900]="paymentMethod === 'card'">
                <input type="radio" value="card" [(ngModel)]="paymentMethod" name="payment" class="w-5 h-5 text-red-500 border-gray-300 focus:ring-red-500">
                <span class="font-medium text-gray-900">Credit/Debit Card</span>
              </label>
              
              <div *ngIf="paymentMethod === 'card'" class="pl-8 pr-4 py-2 space-y-3">
                 <input type="text" placeholder="Card Number" class="w-full px-4 py-2 rounded-lg border border-gray-200 outline-none focus:border-red-500">
                 <div class="flex gap-3">
                    <input type="text" placeholder="MM/YY" class="w-1/2 px-4 py-2 rounded-lg border border-gray-200 outline-none focus:border-red-500">
                    <input type="text" placeholder="CVC" class="w-1/2 px-4 py-2 rounded-lg border border-gray-200 outline-none focus:border-red-500">
                 </div>
              </div>

              <label class="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:border-gray-300 transition-colors" [class.border-gray-900]="paymentMethod === 'cash'">
                <input type="radio" value="cash" [(ngModel)]="paymentMethod" name="payment" class="w-5 h-5 text-red-500 border-gray-300 focus:ring-red-500">
                <span class="font-medium text-gray-900">Cash on Delivery</span>
              </label>
            </div>
          </div>

          <button type="submit" [disabled]="loading() || cartService.cart().length === 0"
            class="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-red-500 transition-colors disabled:opacity-50 mt-4 flex items-center justify-center shadow-lg">
            <span *ngIf="!loading()">Place Order (\${{ cartService.cartTotal().toFixed(2) }})</span>
            <svg *ngIf="loading()" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </button>

        </form>

      </div>
    </div>
  `
})
export class CheckoutComponent {
  cartService = inject(CartService);
  authService = inject(AuthService);
  router = inject(Router);

  address = '';
  paymentMethod = 'card';
  
  loading = signal(false);
  orderSuccess = signal(false);
  errorMessage = signal('');

  async placeOrder() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    
    if (!this.address) {
      this.errorMessage.set('Please enter a delivery address');
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    const payload = {
      userId: this.authService.currentUser()?.id,
      items: this.cartService.cart().map(i => ({ foodId: i.food._id, quantity: i.quantity })),
      shippingAddress: this.address,
      paymentMethod: this.paymentMethod,
      totalAmount: this.cartService.cartTotal()
    };

    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Order submission failed');
      
      this.cartService.clearCart();
      this.orderSuccess.set(true);
    } catch (e: any) {
      this.errorMessage.set(e.message);
    } finally {
      this.loading.set(false);
    }
  }

  goToHome() {
    this.router.navigate(['/']);
  }
}
