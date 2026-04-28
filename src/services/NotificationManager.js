class NotificationManager {
  static instance = null;

  constructor() {
    // If an instance already exists, return it instead of creating a new one.
    if (NotificationManager.instance) {
      return NotificationManager.instance;
    }

    this.notifications = [];
    this.listeners = new Set();
    this.nextId = 1;

    NotificationManager.instance = this;
  }

  static getInstance() {
    if (!NotificationManager.instance) {
      NotificationManager.instance = new NotificationManager();
    }

    return NotificationManager.instance;
  }

  addNotification(message) {
    const cleanMessage = message.trim();

    if (!cleanMessage) {
      return;
    }

    this.notifications = [
      ...this.notifications,
      { id: this.nextId++, message: cleanMessage }
    ];
    this.notifySubscribers();
  }

  removeNotification(id) {
    this.notifications = this.notifications.filter(
      (notification) => notification.id !== id
    );
    this.notifySubscribers();
  }

  clearNotifications() {
    this.notifications = [];
    this.notifySubscribers();
  }

  getNotifications() {
    return this.notifications;
  }

  subscribe(listener) {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  }

  notifySubscribers() {
    this.listeners.forEach((listener) => listener(this.getNotifications()));
  }
}

const notificationManager = NotificationManager.getInstance();

export { NotificationManager, notificationManager };
