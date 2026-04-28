import React from "react";
import { NotificationManager, notificationManager } from "../services/NotificationManager";

function Explanation() {
  const sameInstanceCheck =
    notificationManager === NotificationManager.getInstance();

  return (
    <section className="card explanation-card">
      <h2>Explanation</h2>
      <p>
        <strong>What is the Singleton Pattern?</strong> It is a design pattern
        that allows only one object instance to exist and gives the whole
        application access to that same object.
      </p>
      <p>
        <strong>Why use it here?</strong> A notification system should behave
        like one global source of truth so that every component reads and
        updates the same notifications.
      </p>
      <p>
        <strong>How do React components share it?</strong> Each component
        imports the same exported <code>notificationManager</code> instance.
        Because the class is a Singleton, they all talk to one shared object.
      </p>
      <p>
        <strong>Singleton check:</strong> <code>{String(sameInstanceCheck)}</code>
      </p>
    </section>
  );
}

export default Explanation;
