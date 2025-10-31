import { User, Event, Registration } from '@/types';

const STORAGE_KEYS = {
  CURRENT_USER: 'liet_current_user',
  USERS: 'liet_users',
  EVENTS: 'liet_events',
  REGISTRATIONS: 'liet_registrations',
};

// Initial sample events
const initialEvents: Event[] = [
  {
    id: '1',
    title: 'Tech Symposium 2025',
    date: '2025-11-15',
    location: 'Main Auditorium',
    description: 'Annual technical symposium featuring workshops and competitions',
    type: 'campus',
  },
  {
    id: '2',
    title: 'IEEE Conference',
    date: '2025-11-20',
    location: 'Conference Hall A',
    description: 'International conference on emerging technologies',
    type: 'outside',
  },
  {
    id: '3',
    title: 'Cultural Fest',
    date: '2025-11-25',
    location: 'Open Ground',
    description: 'Annual cultural festival with music, dance, and drama',
    type: 'campus',
  },
  {
    id: '4',
    title: 'Hackathon 2025',
    date: '2025-12-01',
    location: 'Computer Lab',
    description: '24-hour coding competition with exciting prizes',
    type: 'campus',
  },
  {
    id: '5',
    title: 'Industry Expert Talk',
    date: '2025-12-05',
    location: 'Seminar Hall',
    description: 'Guest lecture by leading industry professionals',
    type: 'outside',
  },
];

// Initialize storage with sample data
export const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEYS.EVENTS)) {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(initialEvents));
  }
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.REGISTRATIONS)) {
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify([]));
  }
};

// User management
export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
};

export const setCurrentUser = (user: User | null) => {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
};

export const getUsers = (): User[] => {
  const users = localStorage.getItem(STORAGE_KEYS.USERS);
  return users ? JSON.parse(users) : [];
};

export const addUser = (user: User) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

export const updateUser = (updatedUser: User) => {
  const users = getUsers();
  const index = users.findIndex(u => u.id === updatedUser.id);
  if (index !== -1) {
    users[index] = updatedUser;
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    if (getCurrentUser()?.id === updatedUser.id) {
      setCurrentUser(updatedUser);
    }
  }
};

// Event management
export const getEvents = (): Event[] => {
  const events = localStorage.getItem(STORAGE_KEYS.EVENTS);
  return events ? JSON.parse(events) : [];
};

export const addEvent = (event: Event) => {
  const events = getEvents();
  events.push(event);
  localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
};

// Registration management
export const getRegistrations = (): Registration[] => {
  const registrations = localStorage.getItem(STORAGE_KEYS.REGISTRATIONS);
  return registrations ? JSON.parse(registrations) : [];
};

export const addRegistration = (userId: string, eventId: string) => {
  const registrations = getRegistrations();
  const exists = registrations.find(r => r.userId === userId && r.eventId === eventId);
  
  if (!exists) {
    registrations.push({
      userId,
      eventId,
      registeredAt: new Date().toISOString(),
    });
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(registrations));
    return true;
  }
  return false;
};

export const getUserRegistrations = (userId: string): Event[] => {
  const registrations = getRegistrations();
  const events = getEvents();
  const userRegistrations = registrations.filter(r => r.userId === userId);
  
  return events.filter(event => 
    userRegistrations.some(r => r.eventId === event.id)
  );
};

export const isUserRegistered = (userId: string, eventId: string): boolean => {
  const registrations = getRegistrations();
  return registrations.some(r => r.userId === userId && r.eventId === eventId);
};
