import apiClient from './api';

// --- Application Management ---
export const getAllApplications = (page = 0, size = 10, sort = 'submittedAt,desc', searchTerm = '') => {
    return apiClient.get(`/admin/applications?page=${page}&size=${size}&sort=${sort}&search=${searchTerm}`);
};

export const assignReviewer = (applicationId, reviewerId) => {
    return apiClient.put(`/admin/applications/${applicationId}/assign-reviewer/${reviewerId}`);
};

// --- Food Truck / Vendor Management ---
export const getRunningFoodTrucks = (searchTerm = '') => {
    return apiClient.get(`/admin/running-foodtrucks?search=${searchTerm}`);
};

export const assignInspector = (vendorId, inspectorId) => {
    return apiClient.put(`/admin/vendors/${vendorId}/assign-inspector/${inspectorId}`);
};

// --- User Fetching for Assignment ---
export const getAvailableReviewers = () => {
    // Assuming this endpoint exists on the backend
    return apiClient.get('/admin/users/reviewers');
};

export const getAvailableInspectors = () => {
    // Assuming this endpoint exists on the backend
    return apiClient.get('/admin/users/inspectors');
};