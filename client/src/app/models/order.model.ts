import { Room } from './room.model';
import { User } from './user.model';

export interface Order {
  orderId: number;
  checkInDate: string;
  checkOutDate: string;
  rooms?: Room[];
  user?: User;
}

export interface OrderRequest {
  roomId: number;
  userId: number;
  checkInDate: string;
  checkOutDate: string;
}
