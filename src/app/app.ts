import { Component, signal } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { Head } from './core/header/head';
import { Footer } from './core/footer/footer';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, Head, Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  isBlurred = false;
  protected readonly title = signal('rental');
  // constructor(private router: Router) {
  //   this.router.events.subscribe(() => {
  //     const currentRoute = this.router.url;
  //     this.isBlurred = currentRoute === '/login' || currentRoute === '/register';
  //   });
  // }
}