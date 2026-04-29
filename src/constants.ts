import { ActivityType, Site, Equipment, Worker, User, UserRole, WorkLog } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Thompson',
  role: UserRole.ADMIN,
  email: 'alex.t@equipforce.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
};

export const MOCK_SITES: Site[] = [
  { id: 's1', name: 'Skyline Plaza', location: 'Downtown Chicago', status: 'active' },
  { id: 's2', name: 'Green Valley Bridge', location: 'Austin, TX', status: 'active' },
  { id: 's3', name: 'Harbor Terminal', location: 'Seattle, WA', status: 'completed' },
];

export const MOCK_EQUIPMENT: Equipment[] = [
  { id: 'e1', name: 'Caterpillar 320 Excavator', category: 'Heavy', status: 'in-use', currentSiteId: 's1', serialNumber: 'CAT-320-X1' },
  { id: 'e2', name: 'Bobcat T770 Compact Loader', category: 'Heavy', status: 'available', serialNumber: 'BC-T770-L4' },
  { id: 'e3', name: 'Hilti TE 70-ATC Combihammer', category: 'Tool', status: 'in-use', currentSiteId: 's2', serialNumber: 'HLT-70-A9' },
  { id: 'e4', name: 'Ford F-150 Service Truck', category: 'Vehicle', status: 'maintenance', serialNumber: 'FRD-F150-T2' },
];

export const MOCK_WORKERS: Worker[] = [
  { id: 'w1', name: 'John Miller', trade: 'Foreman', contact: '+1 555-0101', currentSiteId: 's1', status: 'active' },
  { id: 'w2', name: 'Sarah Chen', trade: 'Electrician', contact: '+1 555-0102', currentSiteId: 's1', status: 'active' },
  { id: 'w3', name: 'Mike Ross', trade: 'Operator', contact: '+1 555-0103', currentSiteId: 's2', status: 'active' },
  { id: 'w4', name: 'David Wilson', trade: 'Laborer', contact: '+1 555-0104', status: 'on-leave' },
];

export const MOCK_LOGS: WorkLog[] = [
  { id: 'l1', workerId: 'w1', workerName: 'John Miller', siteId: 's1', siteName: 'Skyline Plaza', date: '2024-04-27', hours: 8, overtime: 2, activityType: ActivityType.SUPERVISION, activityDescription: 'Excavation management & team briefing', status: 'submitted', equipmentId: 'e1', equipmentName: 'Caterpillar 320 Excavator' },
  { id: 'l2', workerId: 'w2', workerName: 'Sarah Chen', siteId: 's1', siteName: 'Skyline Plaza', date: '2024-04-27', hours: 8, overtime: 0, activityType: ActivityType.ELECTRICAL, activityDescription: 'Wiring main control panel', status: 'approved' },
  { id: 'l3', workerId: 'w3', workerName: 'Mike Ross', siteId: 's2', siteName: 'Green Valley Bridge', date: '2024-04-27', hours: 10, overtime: 0, activityType: ActivityType.CIVIL, activityDescription: 'Grading foundation area', status: 'submitted', equipmentId: 'e3', equipmentName: 'Hilti TE 70-ATC Combihammer' },
];
