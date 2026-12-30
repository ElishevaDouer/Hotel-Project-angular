export interface EmailRequest {
  messageText: string;
  recipientEmail: string;
}

export interface EmailData {
  recipientEmail: string;
  userName: string;
  roomId: number;
  checkInDate: string;
  checkOutDate: string;
  amount: number;
}
