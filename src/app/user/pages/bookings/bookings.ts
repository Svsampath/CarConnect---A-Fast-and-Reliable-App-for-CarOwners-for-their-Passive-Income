import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../shared/services/auth.service';
import { BookingsService } from '../../../shared/services/bookings.service';
import { CarService } from '../../../shared/services/car.service';
import { Booking } from '../../../shared/models/booking.model';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './bookings.html',
  styleUrl: './bookings.css'
})
export class Bookings implements OnInit {
  showBookingForm = false;
  selectedCar: any = null;
  userBookings: Booking[] = [];
  availableCars: any[] = [];

  bookingForm = {
    startDate: '',
    endDate: '',
    pickupLocation: '',
    dropoffLocation: '',
    paymentMethod: 'cash' as 'cash' | 'gpay' | 'card' | 'upi'
  };
//dependency injection
  constructor(
    private authService: AuthService,
    private bookingsService: BookingsService,
    private carService: CarService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadUserBookings();
    this.loadAvailableCars();
    // Preselect car when arriving with ?carId=
    const carIdParam = this.route.snapshot.queryParamMap.get('carId');
    if (carIdParam) {
      const id = Number(carIdParam);
      const car = this.carService.getAllCars().find(c => c.id === id);
      if (car) {
        this.startBooking(car);
      }
    }
  }

  loadUserBookings(): void {
    const user = this.authService.getUser();
    if (user) {
      this.userBookings = this.bookingsService.getUserBookings(user.id);
    }
  }

  loadAvailableCars(): void {
    this.availableCars = this.carService.getAvailableCars();
  }

  startBooking(car: any): void {
    this.selectedCar = car;
    this.showBookingForm = true;
    this.bookingForm = {
      startDate: '',
      endDate: '',
      pickupLocation: '',
      dropoffLocation: '',
      paymentMethod: 'cash'
    };
  }

  calculateTotal(): number {
    if (!this.bookingForm.startDate || !this.bookingForm.endDate || !this.selectedCar) {
      return 0;
    }
    const startDate = new Date(this.bookingForm.startDate);
    const endDate = new Date(this.bookingForm.endDate);
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    return days * this.selectedCar.price;
  }

  onSubmitBooking(): void {
    if (!this.selectedCar) return;

    const user = this.authService.getUser();
    if (!user) return;

    const totalDays = Math.ceil((new Date(this.bookingForm.endDate).getTime() - new Date(this.bookingForm.startDate).getTime()) / (1000 * 60 * 60 * 24));
    const totalAmount = totalDays * this.selectedCar.price;

    const newBooking: Booking = {
      id: Date.now(),
      carId: this.selectedCar.id,
      userId: user.id,
      carName: this.selectedCar.name,
      carModel: this.selectedCar.model,
      carImage: this.selectedCar.image,
      startDate: new Date(this.bookingForm.startDate),
      endDate: new Date(this.bookingForm.endDate),
      pickupLocation: this.bookingForm.pickupLocation,
      dropoffLocation: this.bookingForm.dropoffLocation,
      totalDays: totalDays,
      dailyRate: this.selectedCar.price,
      totalAmount: totalAmount,
      paymentMethod: this.bookingForm.paymentMethod,
      status: 'pending',
      bookingDate: new Date()
    };

    this.bookingsService.createBooking(newBooking);
    this.loadUserBookings();
    this.showBookingForm = false;
    this.selectedCar = null;
    alert('Booking submitted successfully!');
  }

  cancelBooking(bookingId: number): void {
    this.bookingsService.cancelBooking(bookingId);
    this.loadUserBookings();
  }
}
