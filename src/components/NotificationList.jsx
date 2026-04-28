import React from "react";
import { useNotifications } from "../hooks/useNotifications";
import { notificationManager } from "../services/NotificationManager";

function NotificationList() {
  const { notifications } = useNotifications();

  return (
    <section className="card">
      <h2>Notification List</h2>
      <p>
        All items below come from the same singleton instance used across the
        app.
      </p>

      {notifications.length === 0 ? (
        <div className="empty-state">No notifications yet.</div>
      ) : (
        <ul className="notification-list">
          {notifications.map((notification) => (
            <li key={notification.id}>
              <span>{notification.message}</span>
              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  notificationManager.removeNotification(notification.id)
                }
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default NotificationList;
