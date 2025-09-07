import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private storageKey = 'cart';

  getCart(): any[] {
    const storedCart = localStorage.getItem(this.storageKey);
    return storedCart ? JSON.parse(storedCart) : [];
  }

  private saveCart(cart: any[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(cart));
  }

  addItem(item: any) {
    const cart = this.getCart();
    const existing = cart.find(c => c.name === item.name);

    if (existing) {
      existing.quantity += item.quantity || 1;
    } else {
      cart.push({ ...item, quantity: item.quantity || 1 });
    }

    this.saveCart(cart);
  }

  removeItem(index: number) {
    const cart = this.getCart();
    if (index >= 0 && index < cart.length) {
      cart.splice(index, 1);
      this.saveCart(cart);
    }
  }

  clearCart() {
    localStorage.removeItem(this.storageKey);
  }

  getTotal(): number {
    const cart = this.getCart();
    return cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }
}
