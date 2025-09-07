import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  menuItems: any[] = [];
  private apiUrl = 'http://localhost:5030/api/menu';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (res) => (this.menuItems = res),
      error: (err) => console.error('❌ Error fetching menu', err)
    });
  }

  // ✅ Add to cart
  addToCart(item: any) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');

    const existing = cart.find((c: any) => c.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        price: Number(item.price) || 0, 
        quantity: 1   // ✅ default quantity
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${item.name} added to cart ✅`);
  }
}
