
import { Service, VisitHistory } from './types';

export const MOCK_SERVICES: Service[] = [
  { id: '1', name: 'Department of Immigration', category: 'Passport', distance: '1.2 km', crowdLevel: 'High', waitDuration: 45, bestTimeToVisit: '2:30 PM', location: 'Battaramulla' },
  { id: '2', name: 'People\'s Bank - City Branch', category: 'Bank', distance: '0.8 km', crowdLevel: 'Low', waitDuration: 5, bestTimeToVisit: 'Now', location: 'Colombo 01' },
  { id: '3', name: 'General Hospital OPD', category: 'Hospital', distance: '2.5 km', crowdLevel: 'Medium', waitDuration: 20, bestTimeToVisit: '11:00 AM', location: 'Colombo 08' },
  { id: '4', name: 'Divisional Secretariat', category: 'Grama Sewaka', distance: '3.1 km', crowdLevel: 'High', waitDuration: 60, bestTimeToVisit: '3:00 PM', location: 'Kaduwela' },
  { id: '5', name: 'Dialog Service Center', category: 'Telecom', distance: '0.5 km', crowdLevel: 'Medium', waitDuration: 15, bestTimeToVisit: '4:15 PM', location: 'Liberty Plaza' }
];

export const MOCK_HISTORY: VisitHistory[] = [
  { id: 'h1', serviceName: 'Bank of Ceylon', date: '2023-10-12', timeSaved: 35 },
  { id: 'h2', serviceName: 'Nawaloka Hospital', date: '2023-10-05', timeSaved: 120 },
  { id: 'h3', serviceName: 'Department of Motor Traffic', date: '2023-09-28', timeSaved: 90 },
  { id: 'h4', serviceName: 'Mobitel Arcade', date: '2023-09-15', timeSaved: 15 },
];

export const STATS_DATA = [
  { name: 'Week 1', time: 120 },
  { name: 'Week 2', time: 180 },
  { name: 'Week 3', time: 90 },
  { name: 'Week 4', time: 300 },
];
