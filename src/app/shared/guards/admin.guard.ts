import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.authService.isLogin()) {
      const user = this.authService.getUser();
      if (user && user.userType === 'admin') {
        return true;
      } else {
        alert('Access denied. Admin privileges required.');
        this.router.navigate(['/user/dashboard']);
        return false;
      }
    } else {
      alert('Please login to access admin features');
      this.router.navigate(['/login']);
      return false;
    }
  }
}






