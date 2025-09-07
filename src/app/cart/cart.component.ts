import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  totalPrice: number = 0;
  private apiUrl = 'http://localhost:5030/api/orders';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadCart();
  }

  // ✅ Load cart from localStorage
  loadCart() {
    const storedCart = localStorage.getItem('cart');
    this.cartItems = storedCart ? JSON.parse(storedCart) : [];
    this.calculateTotal();
  }

  // ✅ Remove item from cart
  removeItem(index: number) {
    this.cartItems.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
    this.calculateTotal();
  }

  // ✅ Calculate total price
  calculateTotal() {
    this.totalPrice = this.cartItems.reduce(
      (sum, item) => sum + (item.price > 0 ? item.price : 1) * (item.quantity > 0 ? item.quantity : 1),
      0
    );
  }

  // ✅ Place order and redirect to OrderPlaced page
  checkout() {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    // 🔹 local const is allowed here
    const order = {
      userId: localStorage.getItem('username') || 'guest',
      items: this.cartItems.map(i => ({
        name: i.name,
        quantity: i.quantity > 0 ? i.quantity : 1,  // ✅ default 1
        price: i.price > 0 ? i.price : 1            // ✅ default 1
      }))
    };

    this.http.post<any>(this.apiUrl, order).subscribe({
      next: (res) => {
        alert(res.message);
        localStorage.removeItem('cart'); // clear cart after order
        this.router.navigate(['/order-placed', res.orderId]);
      },
      error: (err) => {
        console.error('❌ Failed to place order', err);
        alert('❌ Failed to place order: ' + JSON.stringify(err.error));
      }
    });
  }
}
