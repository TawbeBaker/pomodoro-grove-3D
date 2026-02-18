import { useContext } from 'react';
import { NotificationContext } from './NotificationContext';
import type { NotificationContextType } from './NotificationContext';

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};