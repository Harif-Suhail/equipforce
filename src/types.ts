export enum UserRole {
  ADMIN = 'ADMIN',
  PROJECT_MANAGER = 'PROJECT_MANAGER',
  DEPARTMENT_HEAD = 'DEPARTMENT_HEAD',
  FIELD_WORKER = 'FIELD_WORKER'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
  email: string;
}

export interface Site {
  id: string;
  name: string;
  location: string;
  status: 'active' | 'completed' | 'on-hold';
}

export interface Equipment {
  id: string;
  name: string;
  category: 'Heavy' | 'Light' | 'Tool' | 'Vehicle';
  status: 'available' | 'in-use' | 'maintenance' | 'broken';
  currentSiteId?: string;
  serialNumber: string;
}

export interface Worker {
  id: string;
  name: string;
  trade: string;
  contact: string;
  currentSiteId?: string;
  status: 'active' | 'on-leave' | 'inactive';
}

export enum ActivityType {
  ELECTRICAL = 'Electrical',
  CIVIL = 'Civil',
  MECHANICAL = 'Mechanical',
  PLUMBING = 'Plumbing',
  GENERAL = 'General Labor',
  SUPERVISION = 'Supervision'
}

export interface WorkLog {
  id: string;
  workerId: string;
  workerName?: string; // Added for convenience in prototype
  siteId: string;
  siteName?: string; // Added for convenience in prototype
  date: string;
  hours: number;
  overtime: number;
  activityType: ActivityType;
  activityDescription: string;
  status: 'pending' | 'approved' | 'rejected' | 'draft' | 'submitted';
  equipmentId?: string;
  equipmentName?: string;
  attachmentUrl?: string;
  notes?: string;
}

export enum DayStatus {
  PRESENT = 'Present',
  LEAVE = 'Leave',
  HOLIDAY = 'Holiday',
  ABSENT = 'Absent'
}

export interface DayLog {
  day: number;
  hours: number;
  overtime: number;
  status: DayStatus;
  isHoliday?: boolean;
}
