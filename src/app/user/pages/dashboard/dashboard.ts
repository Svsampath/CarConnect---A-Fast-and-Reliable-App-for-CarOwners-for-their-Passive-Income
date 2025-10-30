import { Component, OnInit } from '@angular/core';
import { CarService } from '../../../shared/services/car.service';
import { Car } from '../../../shared/models/car.model';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../shared/services/auth.service';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {
  cars: Car[]=[];
  constructor(private carService :CarService,private auth:AuthService,private router:Router) {}
  ngOnInit(): void {
      this.cars=this.carService.getAvailableCars();
  }
  navtoDetails(car:Car){
    if(!this.auth.isLogin()){
      alert('Please login to view details');
      this.router.navigate(['/login']);
      return;
    }
    this.router.navigate(['/user/cars', car.id]);
  }
  navtoBooking(car:Car){
    if(!this.auth.isLogin()){
      alert('Please login to view details');
      this.router.navigate(['/login']);
      return;
    }
    this.router.navigate(['/user/bookings']);
  }
  favorites(car:Car){
    let favor:number[] = JSON.parse(localStorage.getItem('favor') || '[]');
    if(!favor.includes(car.id)){
      favor.push(car.id);
      localStorage.setItem('favor', JSON.stringify(favor));
      alert('Added to favorites');
    }
    else{
      alert(`${car.name} is already in favorites`);
    }
  }

}

