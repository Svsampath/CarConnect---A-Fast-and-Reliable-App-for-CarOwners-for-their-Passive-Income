import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CarService } from '../../../shared/services/car.service';
import { Car } from '../../../shared/models/car.model';

@Component({
  selector: 'app-car-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './car-details.html',
  styleUrl: './car-details.css'
})
export class CarDetails implements OnInit {
  car: Car | undefined;

  constructor(private route: ActivatedRoute, public router: Router, private carService: CarService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const cars = this.carService.getAllCars();
    this.car = cars.find(c => c.id === id);
    if (!this.car) {
      // Navigate back if car not found
      this.router.navigate(['/user/dashboard']);
    }
  }

  bookNow(): void {
    if (!this.car) return;
    this.router.navigate(['/user/bookings'], { queryParams: { carId: this.car.id } });
  }
}


