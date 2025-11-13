import { useState, useEffect } from 'react';

// Custom hook for push notifications
const usePushNotifications = () => {
  const [permission, setPermission] = useState(Notification.permission);

  useEffect(() => {
    setPermission(Notification.permission);
  }, []);

  const requestPermission = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then(permission => {
        setPermission(permission);
      });
    }
  };

  const sendNotification = (title, options = {}) => {
    if (permission === 'granted') {
      return new Notification(title, options);
    }
    return null;
  };

  return {
    permission,
    requestPermission,
    sendNotification,
    isSupported: 'Notification' in window
  };
};

export default usePushNotifications;