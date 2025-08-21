import axios from "axios";

const API_URL = "/notifications"; // Base path from your Spring Boot controller

// Get all notifications
export const getNotifications = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Get a single notification by ID
export const getNotificationById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

// Get notifications for a specific user
export const getNotificationsByUser = async (userId) => {
  const response = await axios.get(`${API_URL}/user/${userId}`);
  return response.data;
};

// Create or update a notification
export const saveNotification = async (notification) => {
  if (notification.id) {
    // PUT could be used if backend supports update
    const response = await axios.put(`${API_URL}/${notification.id}`, notification);
    return response.data;
  } else {
    const response = await axios.post(API_URL, notification);
    return response.data;
  }
};

// Delete a notification
export const deleteNotification = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
