import apiClient from './api';

export const getPendingApplications = () => {
    // This URL now matches the backend controller
    return apiClient.get('/admin/applications/pending');
};

export const getRunningFoodTrucks = () => {
    // This URL now matches the backend controller
    return apiClient.get('/admin/running-foodtrucks');
};

export const assignReviewer = (applicationId, reviewerId) => {
    return apiClient.put(`/admin/applications/${applicationId}/assign-reviewer/${reviewerId}`);
};

export const assignInspector = (vendorId, inspectorId) => {
    return apiClient.put(`/admin/vendors/${vendorId}/assign-inspector/${inspectorId}`);
};

export const getAvailableReviewers = () => {
    return apiClient.get('/admin/users/reviewers');
};

export const getAvailableInspectors = () => {
    return apiClient.get('/admin/users/inspectors');
};