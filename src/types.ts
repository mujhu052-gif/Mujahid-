export type UserRole = 'client' | 'admin';

export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  role: UserRole;
  country?: string;
  preferredContact?: string;
  createdAt: any;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  category: string;
  benefits: string[];
  steps: string[];
  priceRange: string;
  active: boolean;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  serviceId: string;
  serviceName: string;
  status: 'processing' | 'in-progress' | 'completed' | 'on-hold';
  createdAt: any;
  updatedAt: any;
  details?: any;
}

export interface AITool {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  accessLink: string;
  active: boolean;
}

export interface Payment {
  id: string;
  userId: string;
  orderId: string;
  amount: number;
  status: 'paid' | 'pending' | 'refunded';
  method: string;
  createdAt: any;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: any;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  text: string;
  status: 'unread' | 'resolved';
  createdAt: any;
}
