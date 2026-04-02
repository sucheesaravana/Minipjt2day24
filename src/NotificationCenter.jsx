import React, { useState } from "react";

function NotificationCenter() {
  const [notifications, setNotifications] = useState([
    { id: 1, message: "You have a new message" },
    { id: 2, message: "Your order has been shipped" },
    { id: 3, message: "New comment on your post" },
  ]);

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const addNotification = () => {
    const newNotification = {
      id: Date.now(),
      message: "This is a new notification",
    };
    setNotifications((prev) => [...prev, newNotification]);
  };

  return (
    <div>
      <h2>Notification Center</h2>

 
      <ul>
        {notifications.map((notif) => (
          <li key={notif.id}>{notif.message}</li>
        ))}
      </ul>

      {notifications.length > 0 && (
        <button onClick={clearAllNotifications}>
          Clear All Notifications
        </button>
      )}

         <button onClick={addNotification}>
        Add Notification
      </button>
    </div>
  );
}

export default NotificationCenter;