import { Order } from './order.model';

export interface User {
  id: number;
  userName: string;
  userEmail: string;
  userPhone: string;
  orders?: Order[];
}

export interface UserToAdd {
  name: string;
  email: string;
  password: string;
  phone: string;
}

export interface UserToLogin {
  email: string;
  password: string;
}

export interface GoogleUser {
  email: string;
  userName: string;
  picture: string;
  googleId: string;
}
