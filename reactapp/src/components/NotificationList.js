import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getNotifications,
  deleteNotification
} from "../services/notificationService";

const NotificationList = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    const data = await getNotifications();
    setNotifications(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this notification?")) {
      await deleteNotification(id);
      loadNotifications();
    }
  };

  return (
    <div>
      <h2>Notifications</h2>
      <Link to="/notifications/add" className="btn btn-primary">Add Notification</Link>
      <table border="1" cellPadding="10" style={{ marginTop: "10px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>Subject</th>
            <th>Sent</th>
            <th>SMS</th>
            <th>Sent At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {notifications.map((n) => (
            <tr key={n.id}>
              <td>{n.id}</td>
              <td>{n.userId}</td>
              <td>{n.subject}</td>
              <td>{n.sent ? "Yes" : "No"}</td>
              <td>{n.sms ? "SMS" : "Email"}</td>
              <td>{n.sentAt || "-"}</td>
              <td>
                <Link to={`/notifications/edit/${n.id}`}>Edit</Link>{" "}
                <button onClick={() => handleDelete(n.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default NotificationList;
