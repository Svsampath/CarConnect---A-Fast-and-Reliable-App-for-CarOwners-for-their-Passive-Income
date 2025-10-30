import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-head',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './head.html',
  styleUrl: './head.css'
})
export class Head implements OnInit {
  isLogin = false;
  username = '';
  userType = '';

  constructor(
    private router: Router,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.updateAuthState();
  }

  updateAuthState(): void {
    this.isLogin = this.auth.isLogin();
    const user = this.auth.getUser();
    this.username = user?.fullName || '';
    this.userType = user?.userType || '';
  }

  logout(): void {
    this.auth.logout();
    this.updateAuthState();
    this.router.navigate(['/login']);
  }
}
