import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-placed',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-placed.component.html',
  styleUrls: ['./order-placed.component.css']
})
export class OrderPlacedComponent implements OnInit {
  orderDetails: any;
  private apiUrl = 'http://localhost:5030/api/orders';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const orderId = this.route.snapshot.paramMap.get('id');
    if (orderId) {
      this.http.get(`${this.apiUrl}/${orderId}`).subscribe({
        next: (res) => (this.orderDetails = res),
        error: () => alert('❌ Unable to load order details')
      });
    } else {
      alert('No order found');
      this.router.navigate(['/menu']);
    }
  }

  // ✅ Public method that template can call
  goToMenu() {
    this.router.navigate(['/menu']);
  }
}
