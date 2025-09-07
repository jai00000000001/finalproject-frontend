import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-login.component.html'
})
export class UserLoginComponent {
  creds = { username: '', password: '' };
  errorMessage: string = '';
  private apiUrl = 'http://localhost:5030/api/auth/login';

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    // Simple validation
    if (!this.creds.username || !this.creds.password) {
      this.errorMessage = 'Username and password are required.';
      return;
    }

    this.http.post<any>(this.apiUrl, this.creds).subscribe({
      next: (res) => {
        if (res.role === 'User') {
          localStorage.setItem('token', res.token);
          localStorage.setItem('role', res.role);
          this.errorMessage = '';
          // Navigate to menu
          this.router.navigate(['/menu']);
        } else {
          this.errorMessage = 'This account is not a User.';
        }
      },
      error: (err) => {
        if (err.status === 401) {
          this.errorMessage = 'Invalid credentials. Please try again.';
        } else {
          this.errorMessage = 'Login failed. Please try later.';
        }
      }
    });
  }
}
