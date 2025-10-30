import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { User } from "../models/user.model";

@Injectable({providedIn:'root'})
export class AuthService{
    private users: User[] = [
        // Default admin user
        {
            id: 1,
            fullName: 'Admin User',
            email: 'admin@rental.com',
            password: 'admin123',
            userType: 'admin',
            favorites: []
        }
    ];

    constructor(private router: Router) {
        const savedUsers = localStorage.getItem('registeredUsers');
        if (savedUsers) {
            this.users = JSON.parse(savedUsers);
        }
    }

    isLogin(): boolean {
        return !!localStorage.getItem('currentUser');
    }

    getUser(): User | null {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    login(email: string, password: string): { success: boolean; message: string } {
        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            return { success: true, message: 'Login successful' };
        } else {
            return { success: false, message: 'Account doesn\'t exist. Please register now.' };
        }
    }

    register(userData: Omit<User, 'id' | 'favorites'>): { success: boolean; message: string } {
        const existingUser = this.users.find(u => u.email === userData.email);
        if (existingUser) {
            return { success: false, message: 'User with this email already exists' };
        }
        const newUser: User = {
            ...userData,
            id: this.users.length + 1,
            favorites: []
        };

        this.users.push(newUser);
        localStorage.setItem('registeredUsers', JSON.stringify(this.users));
        
        return { success: true, message: 'Registration successful' };
    }

    logout(): void {
        localStorage.removeItem('currentUser');
        this.router.navigate(['/login']);
    }

    navigateAfterLogin(): void {
        const user = this.getUser();
        if (user) {
            if (user.userType === 'admin') {
                this.router.navigate(['/admin/dashboard']);
            } else {
                this.router.navigate(['/user/dashboard']);
            }
        }
    }
}