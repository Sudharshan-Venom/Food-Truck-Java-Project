import apiClient from './api';

// --- User Management ---
export const getAllUsers = (page = 0, size = 10, searchTerm = '') => {
    return apiClient.get(`/super-admin/users?page=${page}&size=${size}&search=${searchTerm}`);
};

export const updateUserRoles = (userId, roles) => {
    // roles should be an array of strings, e.g., ["ROLE_ADMIN", "ROLE_REVIEWER"]
    return apiClient.put(`/super-admin/users/${userId}/roles`, roles);
};

export const deleteUser = (userId) => {
    return apiClient.delete(`/super-admin/users/${userId}`);
};

// --- Audit Log Management ---
export const getAuditLogs = (page = 0, size = 10) => {
    return apiClient.get(`/super-admin/audit-logs?page=${page}&size=${size}`);
};