// data/users.ts
// Defines the User type and exports the seed data array.

export interface User {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
}

export const initialUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Frontend Developer',
    email: 'sarah.johnson@techcorp.com',
    phone: '+1 (555) 234-5678',
  },
  {
    id: '2',
    name: 'Marcus Williams',
    role: 'Product Manager',
    email: 'marcus.williams@techcorp.com',
    phone: '+1 (555) 345-6789',
  },
  {
    id: '3',
    name: 'Priya Patel',
    role: 'UX Designer',
    email: 'priya.patel@techcorp.com',
    phone: '+1 (555) 456-7890',
  },
  {
    id: '4',
    name: 'David Chen',
    role: 'Backend Engineer',
    email: 'david.chen@techcorp.com',
    phone: '+1 (555) 567-8901',
  },
  {
    id: '5',
    name: 'Emily Rodriguez',
    role: 'DevOps Engineer',
    email: 'emily.rodriguez@techcorp.com',
    phone: '+1 (555) 678-9012',
  },
  {
    id: '6',
    name: 'James Okafor',
    role: 'QA Engineer',
    email: 'james.okafor@techcorp.com',
    phone: '+1 (555) 789-0123',
  },
];
