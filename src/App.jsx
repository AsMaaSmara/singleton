import React from "react";
import Header from "./components/Header";
import AddNotification from "./components/AddNotification";
import NotificationList from "./components/NotificationList";
import ClearNotifications from "./components/ClearNotifications";

function App() {
  return (
    <main className="app-shell">
      <Header />

      <section className="grid-layout">
        <AddNotification />
        <ClearNotifications />
        <NotificationList />
      </section>
    </main>
  );
}

export default App;
