// src/services/roleService.js
import axios from "axios";

const API_URL = "http://localhost:8080/api/roles";

// Get all roles
export const fetchRoles = () => {
  return axios.get(API_URL);
};

// Get role by ID
export const getRoleById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

// Create a new role
export const createRole = (role) => {
  return axios.post(API_URL, role);
};

// Update existing role
export const updateRole = (id, role) => {
  return axios.put(`${API_URL}/${id}`, role);
};

// Delete role
export const deleteRole = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
