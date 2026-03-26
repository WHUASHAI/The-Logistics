export interface User {
  id: string;
  name: string;
  role: 'host' | 'merchant';
  email: string;
}

export interface Space {
  id: string;
  host_id: string;
  title: string;
  address: string;
  capacity_sqm: number;
  price_per_day: number;
  is_active: boolean;
  image_url?: string;
}

export interface Booking {
  id: string;
  space_id: string;
  merchant_id: string;
  start_date: string;
  end_date: string;
  status: 'pending' | 'active' | 'completed';
}

export interface SpaceWithBookings extends Space {
  bookings: Booking[];
}
