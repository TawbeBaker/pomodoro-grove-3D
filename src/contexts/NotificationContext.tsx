import React, { createContext, useState, useCallback } from 'react';

interface NotificationItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'unlock';
  duration?: number;
}

interface NotificationContextType {
  notifications: NotificationItem[];
  showNotification: (message: string, type?: 'success' | 'info' | 'unlock', duration?: number) => void;
  removeNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const showNotification = useCallback(
    (message: string, type: 'success' | 'info' | 'unlock' = 'success', duration = 4000) => {
      const id = Date.now().toString();
      const notification: NotificationItem = {
        id,
        message,
        type,
        duration,
      };

      setNotifications((prev) => [...prev, notification]);

      // Auto-remove after duration
      setTimeout(() => {
        removeNotification(id);
      }, duration + 300); // +300 for fade out animation
    },
    [removeNotification]
  );

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        showNotification,
        removeNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export { NotificationContext };
export type { NotificationContextType };