import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CarService } from '../../../shared/services/car.service';
import { Car } from '../../../shared/models/car.model';

@Component({
  selector: 'app-cars',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cars.html',
  styleUrl: './cars.css'
})
export class Cars implements OnInit {
  cars: Car[] = [];
  showAddForm = false;
  editingCar: Car | null = null;

  carForm = {
    name: '',
    model: '',
    price: 0,
    availability: true,
    image: '',
    description: ''
  };

  // Holds a local preview of the selected image (data URL)
  imagePreview: string = '';

  constructor(private carService: CarService) {}

  ngOnInit(): void {
    this.loadCars();
  }

  loadCars(): void {
    this.cars = this.carService.getAllCars();
  }

  showAddCarForm(): void {
    this.showAddForm = true;
    this.editingCar = null;
    this.resetForm();
  }

  showEditCarForm(car: Car): void {
    this.editingCar = car;
    this.showAddForm = true;
    this.carForm = {
      name: car.name,
      model: car.model,
      price: car.price,
      availability: car.availability,
      image: car.image,
      description: car.description
    };
    // If editing, and existing image is a data URL or file path, show it as preview
    this.imagePreview = car.image || '';
  }

  resetForm(): void {
    this.carForm = {
      name: '',
      model: '',
      price: 0,
      availability: true,
      image: '',
      description: ''
    };
    this.imagePreview = '';
  }

  onSubmit(): void {
    if (this.editingCar) {
      // Update existing car
      const updatedCar: Car = {
        ...this.editingCar,
        ...this.carForm
      };
      this.carService.updateCar(updatedCar);
    } else {
      // Add new car
      this.carService.addCar(this.carForm);
    }
    
    this.loadCars();
    this.showAddForm = false;
    this.editingCar = null;
    this.resetForm();
  }

  deleteCar(carId: number): void {
    if (confirm('Are you sure you want to delete this car?')) {
      this.carService.deleteCar(carId);
      this.loadCars();
    }
  }

  cancelForm(): void {
    this.showAddForm = false;
    this.editingCar = null;
    this.resetForm();
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      return;
    }
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      this.imagePreview = result;
      // Store data URL in form; persists via localStorage in this demo
      this.carForm.image = result;
    };
    reader.readAsDataURL(file);
  }
}
