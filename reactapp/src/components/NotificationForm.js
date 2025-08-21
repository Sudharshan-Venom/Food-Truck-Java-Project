import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  saveNotification,
  getNotificationById,
} from "../services/notificationService";

const NotificationForm = () => {
  const [notification, setNotification] = useState({
    userId: "",
    subject: "",
    content: "",
    sent: false,
    sms: false,
    sentAt: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const loadNotification = async () => {
      const data = await getNotificationById(id);
      setNotification(data);
    };

    if (id) {
      loadNotification();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNotification({
      ...notification,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveNotification(notification);
    navigate("/notifications");
  };

  return (
    <div>
      <h2>{id ? "Edit Notification" : "Add Notification"}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>User ID:</label>
          <input
            type="number"
            name="userId"
            value={notification.userId}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Subject:</label>
          <input
            type="text"
            name="subject"
            value={notification.subject}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Content:</label>
          <textarea
            name="content"
            value={notification.content}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              name="sent"
              checked={notification.sent}
              onChange={handleChange}
            />
            Sent
          </label>
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              name="sms"
              checked={notification.sms}
              onChange={handleChange}
            />
            SMS (checked = SMS, unchecked = Email)
          </label>
        </div>

        <div>
          <label>Sent At:</label>
          <input
            type="datetime-local"
            name="sentAt"
            value={notification.sentAt || ""}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default NotificationForm;