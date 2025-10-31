export type UserRole = 'Student' | 'Faculty';

export type Department = 'CSE(AIML)' | 'CSE' | 'CSIT' | 'CSSE' | 'ECE' | 'EEE' | 'MECH';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: Department;
  password: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  type: 'campus' | 'outside';
  postedBy?: string;
}

export interface Registration {
  userId: string;
  eventId: string;
  registeredAt: string;
}
