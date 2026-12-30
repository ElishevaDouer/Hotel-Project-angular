export interface Hotel {
  id: number;
  hotelName: string;
  hotelAddress: string;
  hotelCity: string;
  hotelPhone: string;
  hotelEmail: string;
  imagesUrl: string[];
  rooms?: import('./room.model').Room[];
}

export interface HotelToAdd {
  hotelName: string;
  hotelAddress: string;
  hotelCity: string;
  hotelPhone: string;
  hotelEmail: string;
  imagesUrl: string[];
}
