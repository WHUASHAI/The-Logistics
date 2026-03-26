import { User, Space, Booking } from "@/app/types";

export interface Container {
  id: string;
  serialNumber: string;
  owner: string; // e.g., "Maersk", "MSC"
  status: 'docked' | 'in-transit' | 'delivered';
  location: { lat: number; lng: number };
  lastUpdated: string;
  destination: string;
  contents: string;
}

export const MOCK_USERS: User[] = [
  { id: "u1", name: "Host One", role: "host", email: "host1@example.com" },
  { id: "u2", name: "Merchant Alpha", role: "merchant", email: "alpha@example.com" },
];

export const MOCK_SPACES: Space[] = [
  {
    id: "s1",
    host_id: "u1",
    title: "Manila Distribution Center",
    address: "Tondo, Manila, Metro Manila",
    capacity_sqm: 500,
    price_per_day: 1500,
    is_active: true,
    image_url: "https://images.unsplash.com/photo-1587582423116-ec07293f0395?auto=format&fit=crop&q=80&w=800",
    location: { lat: 14.6186, lng: 120.9723 } // Near port
  },
  {
    id: "s2",
    host_id: "u1",
    title: "Cebu City Warehouse",
    address: "Mandaue City, Cebu, Central Visayas",
    capacity_sqm: 120,
    price_per_day: 1200,
    is_active: true,
    image_url: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800",
    location: { lat: 10.3157, lng: 123.8854 }
  },
];

export const MOCK_CONTAINERS: Container[] = [
  {
    id: "c1",
    serialNumber: "MSKU9283741",
    owner: "Maersk",
    status: "docked",
    location: { lat: 14.595, lng: 120.963 }, // Port of Manila
    lastUpdated: "2024-03-26 08:30 AM",
    destination: "Cebu Warehouse A",
    contents: "Electronic Components",
  },
  {
    id: "c2",
    serialNumber: "MSKU1122334",
    owner: "Maersk",
    status: "docked",
    location: { lat: 14.598, lng: 120.961 }, // Port of Manila
    lastUpdated: "2024-03-26 09:15 AM",
    destination: "Davao Distribution Center",
    contents: "Consumer Goods",
  },
  {
    id: "c3",
    serialNumber: "MSKU4455667",
    owner: "Maersk",
    status: "in-transit",
    location: { lat: 12.8797, lng: 121.7740 }, // Moving through PH waters
    lastUpdated: "2024-03-26 10:00 AM",
    destination: "Batangas Port",
    contents: "Automotive Parts",
  }
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: "b1",
    space_id: "s1",
    merchant_id: "u2",
    start_date: "2024-03-25",
    end_date: "2024-04-05",
    status: "active",
  },
];
