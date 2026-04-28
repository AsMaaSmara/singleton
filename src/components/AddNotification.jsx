import React, { useState } from "react";
import { notificationManager } from "../services/NotificationManager";

function AddNotification() {
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    notificationManager.addNotification(message);
    setMessage("");
  };

  return (
    <section className="card">
      <h2>Add Notification</h2>
      <p>
        This component sends data to the shared <code>NotificationManager</code>
        .
      </p>

      <form className="notification-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Type a notification message"
        />
        <button type="submit">Add</button>
      </form>
    </section>
  );
}

export default AddNotification;
