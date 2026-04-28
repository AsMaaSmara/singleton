import React from "react";
import { useNotifications } from "../hooks/useNotifications";
import { notificationManager } from "../services/NotificationManager";

function ClearNotifications() {
  const { notifications } = useNotifications();

  return (
    <section className="card">
      <h2>Clear Notifications</h2>
      <p>
        This component also talks to the same instance, so one click updates
        the entire app.
      </p>

      <button
        type="button"
        className="danger-button"
        onClick={() => notificationManager.clearNotifications()}
        disabled={notifications.length === 0}
      >
        Clear All
      </button>
    </section>
  );
}

export default ClearNotifications;
