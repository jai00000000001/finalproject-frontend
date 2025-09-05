import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.component.html'
})
export class MenuComponent implements OnInit {
  menuItems: any[] = [];
  categoryFilter: string | null = null;
  private apiUrl = 'http://localhost:5030/api/menu';

  constructor(private http: HttpClient, private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.categoryFilter = params['category'] || null;
      this.fetchMenu();
    });
  }

  fetchMenu() {
    let url = this.apiUrl;
    if (this.categoryFilter) {
      url = `${this.apiUrl}/category/${this.categoryFilter}`;
    }
    this.http.get<any[]>(url).subscribe({
      next: (res) => this.menuItems = res,
      error: (err) => console.error('Error fetching menu:', err)
    });
  }

  addToCart(item: any) {
    // Save cart to localStorage for now (or integrate backend cart API)
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`✅ Added ${item.name} to cart`);
  }
}

