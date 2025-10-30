import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  registerForm = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'user' as 'user' | 'admin'
  };
  errorMessage = '';
  successMessage = '';
  isLoading = false;

  constructor(private authService: AuthService) {}

  onSubmit() {
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    // Validate passwords match
    if (this.registerForm.password !== this.registerForm.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      this.isLoading = false;
      return;
    }

    // Validate password length
    if (this.registerForm.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters long';
      this.isLoading = false;
      return;
    }

    const result = this.authService.register({
      fullName: this.registerForm.fullName,
      email: this.registerForm.email,
      password: this.registerForm.password,
      userType: this.registerForm.userType
    });

    if (result.success) {
      this.successMessage = result.message;
      // Auto login after successful registration
      setTimeout(() => {
        this.authService.login(this.registerForm.email, this.registerForm.password);
        this.authService.navigateAfterLogin();
      }, 1500);
    } else {
      this.errorMessage = result.message;
    }
    
    this.isLoading = false;
  }
}
