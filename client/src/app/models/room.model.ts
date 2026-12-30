import type { Hotel } from './hotel.model';
import type { Order } from './order.model';

export interface RoomType {
  typeId: number;
  description: string;
  rooms?: Room[];
}

export interface Room {
  roomId: number;
  roomType?: RoomType;
  roomNumber: string;
  roomPrice: string;
  hotel?: Hotel;
  adultCount: number;
  childCount: number;
  havePorch: boolean;
  haveJacuzzi: boolean;
  imageUrl: string;
  orders?: Order[];
}

export interface RoomToShow {
  roomId: number;
  RoomTypeDescription: string;
  roomNumber: string;
  roomPrice: string;
  hotelName: string;
  adultCount: number;
  childCount: number;
  havePorch: boolean;
  haveJacuzzi: boolean;
  imageUrl: string;
}

export interface RoomToAdd {
  roomId: number;
  roomTypeId: number;
  roomNumber: string;
  roomPrice: string;
  hotelId: number;
  adultCount: number;
  childCount: number;
  havePorch: boolean;
  haveJacuzzi: boolean;
  imageUrl: string;
}

export interface RoomToSearch {
  numberOfAdults: number;
  numberOfChildren: number;
  checkInDate: string;
  checkOutDate: string;
}

export interface RoomTypeDto {
  description: string;
}
