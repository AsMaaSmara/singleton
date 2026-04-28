# React Singleton Pattern Demo

This is a simple React project that demonstrates the **Singleton Design Pattern** using a practical **Global Notification Manager** example.

## Project Idea

The app contains one shared class called `NotificationManager`.

That class:

- stores notifications
- adds and removes notifications
- clears all notifications
- guarantees that only **one instance** exists in the whole app

Every React component uses that same instance, so all parts of the UI stay in sync.

## Components

- `AddNotification` adds a new notification
- `NotificationList` displays notifications and removes single items
- `ClearNotifications` clears all notifications
- `Header` shows the current notification count
- `Explanation` gives a short theory summary for the exam

## Singleton Files

- `src/services/NotificationManager.js`
- `src/hooks/useNotifications.js`

## Run the Project

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Why Singleton Fits Here

A notification manager should behave like one global service.

If multiple components created separate managers, each part of the UI would have different data. With the Singleton Pattern, all components talk to the same notification source.
