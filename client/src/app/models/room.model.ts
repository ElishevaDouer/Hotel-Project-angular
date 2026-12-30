import { Hotel } from './hotel.model';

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
  orders?: import('./order.model').Order[];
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
