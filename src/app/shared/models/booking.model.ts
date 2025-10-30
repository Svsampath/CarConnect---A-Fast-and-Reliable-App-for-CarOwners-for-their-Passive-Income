export interface Booking {
  id: number;
  carId: number;
  userId: number;
  carName: string;
  carModel: string;
  carImage: string;
  startDate: Date;
  endDate: Date;
  pickupLocation: string;
  dropoffLocation: string;
  totalDays: number;
  dailyRate: number;
  totalAmount: number;
  paymentMethod: 'cash' | 'gpay' | 'card' | 'upi';
  status: 'pending' | 'approved' | 'cancelled';
  bookingDate: Date;
}
