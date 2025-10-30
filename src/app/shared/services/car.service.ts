import { Injectable } from '@angular/core';
import { Car } from '../models/car.model';

@Injectable({ providedIn: 'root' })
export class CarService {
  private cars: Car[] = [
    {
      id: 1,
      name: 'Toyota Camry',
      model: 'Sedan',
      price: 50,
      availability: true,
      image: 'car1.png',
      description: 'A comfortable and reliable sedan perfect for city driving.'
    },
    {
      id: 2,
      name: 'Honda CR-V',
      model: 'SUV',
      price: 70,
      availability: true,
      image: 'car2.png',
      description: 'Spacious SUV ideal for family trips and outdoor adventures.'
    }
  ];

  constructor() {
    const savedCars = localStorage.getItem('cars');
    if (savedCars) {
      this.cars = JSON.parse(savedCars);
    }
  }

  getAvailableCars(): Car[] {
    return this.cars.filter(car => car.availability);
  }

  getAllCars(): Car[] {
    return this.cars;
  }

  addCar(car: Omit<Car, 'id'>): void {
    const newCar: Car = {
      ...car,
      id: this.cars.length + 1
    };
    this.cars.push(newCar);
    this.saveCars();
  }

  updateCar(car: Car): void {
    const index = this.cars.findIndex(c => c.id === car.id);
    if (index !== -1) {
      this.cars[index] = car;
      this.saveCars();
    }
  }

  deleteCar(id: number): void {
    this.cars = this.cars.filter(c => c.id !== id);
    this.saveCars();
  }

  private saveCars(): void {
    localStorage.setItem('cars', JSON.stringify(this.cars));
  }
}
