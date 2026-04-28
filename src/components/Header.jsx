import React from "react";
import { useNotifications } from "../hooks/useNotifications";

function Header() {
  const { notifications } = useNotifications();

  return (
    <header className="app-header">
      <div>
        <h1>Global Notification Manager</h1>
      </div>
      <div className="count-box">
        <span className="count-number">{notifications.length}</span>
        <span className="count-label">Notifications</span>
      </div>
    </header>
  );
}

export default Header;
