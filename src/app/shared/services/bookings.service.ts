import { Injectable } from '@angular/core';
import { Booking } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class BookingsService {
  private bookings: Booking[] = [];

  constructor() {
    const savedBookings = localStorage.getItem('bookings');
    if (savedBookings) {
      this.bookings = JSON.parse(savedBookings);
    }
  }

  createBooking(booking: Booking): void {
    this.bookings.push(booking);
    this.saveBookings();
  }

  getUserBookings(userId: number): Booking[] {
    return this.bookings.filter(booking => booking.userId === userId);
  }

  getAllBookings(): Booking[] {
    return this.bookings;
  }

  approveBooking(bookingId: number): void {
    const booking = this.bookings.find(b => b.id === bookingId);
    if (booking) {
      booking.status = 'approved';
      this.saveBookings();
    }
  }

  rejectBooking(bookingId: number): void {
    const booking = this.bookings.find(b => b.id === bookingId);
    if (booking) {
      booking.status = 'cancelled';
      this.saveBookings();
    }
  }

  cancelBooking(bookingId: number): void {
    const booking = this.bookings.find(b => b.id === bookingId);
    if (booking) {
      booking.status = 'cancelled';
      this.saveBookings();
    }
  }

  private saveBookings(): void {
    localStorage.setItem('bookings', JSON.stringify(this.bookings));
  }
}






