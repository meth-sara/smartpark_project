
export type SlotStatus = 'available' | 'occupied' | 'reserved' | 'selected';

export interface ParkingSlot {
  id: string;
  label: string;
  status: SlotStatus;
  position: [number, number, number];
  pricePerHour: number;
}

export interface Booking {
  id: string;
  slotId: string;
  startTime: Date;
  duration: number; // hours
  totalAmount: number;
}

// Added Service interface used in constants and search
export interface Service {
  id: string;
  name: string;
  category: string;
  distance: string;
  crowdLevel: 'Low' | 'Medium' | 'High';
  waitDuration: number;
  bestTimeToVisit: string;
  location: string;
}

// Added VisitHistory interface used in profile
export interface VisitHistory {
  id: string;
  serviceName: string;
  date: string;
  timeSaved: number;
}

// Added Token interface used in context and queue components
export interface Token {
  id: string;
  serviceId: string;
  serviceName: string;
  tokenNumber: string;
  counter: string;
  queuePosition: number;
  estWaitMinutes: number;
  status: 'Waiting' | 'Checking In' | 'Your Turn';
  joinedAt: Date;
}
