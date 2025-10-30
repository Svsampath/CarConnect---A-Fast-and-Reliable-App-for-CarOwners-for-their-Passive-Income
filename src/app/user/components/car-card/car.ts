import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../shared/services/auth.service';

@Component({
  selector: 'app-car',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './car.html',
  styleUrl: './car.css'
})
export class Car {
  @Input() car: any = {
    id: 1,
    name: 'Sample Car',
    model: 'Sedan',
    price: 50,
    image: 'car1.png',
    description: 'A comfortable sedan for your daily commute.'
  };

  constructor(private authService: AuthService, private router: Router) {}

  onBookNow() {
    if (this.authService.isLogin()) {
      // User is logged in, navigate to booking form or dashboard
      this.router.navigate(['/user/bookings']);
    } else {
      // User is not logged in, show alert
      alert('Please login to view details and bookings');
      this.router.navigate(['/login']);
    }
  }

  onViewDetails() {
    if (this.authService.isLogin()) {
      this.router.navigate(['/user/cars', this.car.id]);
    } else {
      alert('Please login to view details and bookings');
      this.router.navigate(['/login']);
    }
  }
}
