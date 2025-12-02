import { create } from 'zustand';

export type NotificationType = 'inventory' | 'claim' | 'authorization' | 'appointment';
export type NotificationPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Notification {
  id: string;
  type: NotificationType;
  priority: NotificationPriority;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

interface NotificationsState {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
}

// Mock notifications for demo
const generateMockNotifications = (): Notification[] => [
  {
    id: '1',
    type: 'inventory',
    priority: 'high',
    title: 'Low Inventory Alert',
    message: 'Paracetamol 500mg is running low (5 units remaining)',
    timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    read: false,
    actionUrl: '/inventory',
  },
  {
    id: '2',
    type: 'claim',
    priority: 'medium',
    title: 'Pending Claim',
    message: 'Claim CLM-2024-003 has been pending for 5 days',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    read: false,
    actionUrl: '/insurance/claims',
  },
  {
    id: '3',
    type: 'authorization',
    priority: 'urgent',
    title: 'Authorization Expiring',
    message: 'AUTH-2024-002 for Jane Smith expires in 3 days',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
    read: false,
    actionUrl: '/insurance/authorizations',
  },
  {
    id: '4',
    type: 'appointment',
    priority: 'medium',
    title: 'Upcoming Appointment',
    message: '5 appointments scheduled for tomorrow',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    read: false,
    actionUrl: '/appointments',
  },
  {
    id: '5',
    type: 'inventory',
    priority: 'urgent',
    title: 'Critical Stock Alert',
    message: 'Insulin is out of stock - reorder immediately',
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    read: false,
    actionUrl: '/inventory',
  },
  {
    id: '6',
    type: 'claim',
    priority: 'high',
    title: 'Claim Denied',
    message: 'Claim CLM-2024-015 has been denied by United Healthcare',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
    read: true,
    actionUrl: '/insurance/claims',
  },
];

export const useNotificationsStore = create<NotificationsState>((set) => ({
  notifications: generateMockNotifications(),
  unreadCount: generateMockNotifications().filter(n => !n.read).length,
  
  addNotification: (notification) =>
    set((state) => {
      const newNotification: Notification = {
        ...notification,
        id: Date.now().toString(),
        timestamp: new Date(),
        read: false,
      };
      return {
        notifications: [newNotification, ...state.notifications],
        unreadCount: state.unreadCount + 1,
      };
    }),
  
  markAsRead: (id) =>
    set((state) => {
      const notification = state.notifications.find(n => n.id === id);
      if (!notification || notification.read) return state;
      
      return {
        notifications: state.notifications.map(n =>
          n.id === id ? { ...n, read: true } : n
        ),
        unreadCount: state.unreadCount - 1,
      };
    }),
  
  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map(n => ({ ...n, read: true })),
      unreadCount: 0,
    })),
  
  removeNotification: (id) =>
    set((state) => {
      const notification = state.notifications.find(n => n.id === id);
      return {
        notifications: state.notifications.filter(n => n.id !== id),
        unreadCount: notification && !notification.read 
          ? state.unreadCount - 1 
          : state.unreadCount,
      };
    }),
  
  clearAll: () =>
    set({
      notifications: [],
      unreadCount: 0,
    }),
}));
