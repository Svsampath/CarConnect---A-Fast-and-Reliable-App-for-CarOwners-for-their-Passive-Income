import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BookingsService } from '../../../shared/services/bookings.service';
import { CarService } from '../../../shared/services/car.service';
import { Booking } from '../../../shared/models/booking.model';
import { ChartConfiguration, ChartData, ChartType, Chart, ArcElement, Tooltip, Legend, PieController } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

// Register Chart.js components
Chart.register(ArcElement, Tooltip, Legend, PieController);

@Component({
  selector: 'app-dash',
  standalone: true,
  imports: [CommonModule, RouterModule, BaseChartDirective],
  templateUrl: './dash.html',
  styleUrl: './dash.css'
})
export class Dash implements OnInit {
  totalBookings = 0;
  totalEarnings = 0;
  totalCars = 0;
  pendingBookings = 0;
  recentBookings: Booking[] = [];
  availableCars: any[] = [];
  
  // Chart properties
  showAnalyticsModal = false;
  pieChartType: ChartType = 'pie';
  pieChartData: ChartData<'pie'> = {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: [
        '#FF6384',
        '#36A2EB',
        '#FFCE56',
        '#4BC0C0',
        '#9966FF',
        '#FF9F40'
      ]
    }]
  };
  pieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Booking Status Distribution'
      }
    }
  };

  constructor(
    private bookingsService: BookingsService,
    private carService: CarService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    const allBookings = this.bookingsService.getAllBookings();
    this.totalBookings = allBookings.length;
    this.pendingBookings = allBookings.filter((b: Booking) => b.status === 'pending').length;
    
    this.totalEarnings = allBookings
      .filter((b: Booking) => b.status === 'approved')
      .reduce((sum: number, booking: Booking) => sum + booking.totalAmount, 0);

    this.availableCars = this.carService.getAvailableCars();
    this.totalCars = this.availableCars.length;

    this.recentBookings = allBookings
      .sort((a: Booking, b: Booking) => new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime())
      .slice(0, 5);
  }

  approveBooking(bookingId: number): void {
    this.bookingsService.approveBooking(bookingId);
    this.loadDashboardData();
  }

  rejectBooking(bookingId: number): void {
    this.bookingsService.rejectBooking(bookingId);
    this.loadDashboardData();
  }

  showAnalytics(): void {
    this.loadAnalyticsData();
    this.showAnalyticsModal = true;
  }

  closeAnalytics(): void {
    this.showAnalyticsModal = false;
  }

  loadAnalyticsData(): void {
    const allBookings = this.bookingsService.getAllBookings();
    console.log('All bookings:', allBookings);
    
    // Group bookings by status
    const statusCounts: { [key: string]: number } = {};
    allBookings.forEach((booking: Booking) => {
      const status = booking.status;
      statusCounts[status] = (statusCounts[status] || 0) + 1;
    });

    console.log('Status counts:', statusCounts);

    // Prepare chart data
    let labels = Object.keys(statusCounts).map(status => 
      status.charAt(0).toUpperCase() + status.slice(1)
    );
    let data = Object.values(statusCounts);

    // If no data, show a placeholder
    if (labels.length === 0) {
      labels = ['No Data'];
      data = [1];
    }

    console.log('Chart labels:', labels);
    console.log('Chart data:', data);

    this.pieChartData = {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: [
          '#FF6384', // Red for cancelled
          '#36A2EB', // Blue for approved
          '#FFCE56', // Yellow for pending
          '#4BC0C0', // Teal for other statuses
          '#9966FF', // Purple
          '#FF9F40'  // Orange
        ]
      }]
    };

    console.log('Final pie chart data:', this.pieChartData);
  }
}