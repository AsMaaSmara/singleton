import { useEffect, useState } from "react";
import { notificationManager } from "../services/NotificationManager";

export function useNotifications() {
  const [notifications, setNotifications] = useState(
    notificationManager.getNotifications()
  );

  useEffect(() => {
    // Every component subscribes to the same singleton manager.
    const unsubscribe = notificationManager.subscribe((updatedNotifications) => {
      setNotifications([...updatedNotifications]);
    });

    return unsubscribe;
  }, []);

  return {
    notifications,
    notificationManager
  };
}
