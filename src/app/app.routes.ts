import { Routes } from '@angular/router';
import { Dashboard } from './user/pages/dashboard/dashboard';
import { Bookings } from './user/pages/bookings/bookings';
import { CarDetails } from './user/pages/car-details/car-details';
import { Dash} from './admin/pages/dash/dash';
import { Cars } from './admin/pages/cars/cars';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { AuthGuard } from './shared/guards/auth.guard';
import { AdminGuard } from './shared/guards/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'user/dashboard', pathMatch: 'full' },
  { path: 'user/dashboard', component: Dashboard, canActivate: [AuthGuard] },
  { path: 'user/cars/:id', component: CarDetails, canActivate: [AuthGuard] },
  { path: 'user/bookings', component: Bookings, canActivate: [AuthGuard]},
  { path: 'admin/dashboard', component: Dash, canActivate: [AdminGuard] },
  { path: 'admin/cars', component: Cars, canActivate: [AdminGuard] },
  { path: 'login', component: Login },
  { path: 'register', component: Register }
];
