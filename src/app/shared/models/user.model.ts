export interface User {
  id: number;
  fullName: string;
  email: string;
  password: string;
  userType: 'user' | 'admin';
  favorites: number[]; // car IDs
}
