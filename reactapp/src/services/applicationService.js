import apiClient from './api';

export const getApplicationsForVendor = () => {
    return apiClient.get('/vendor/applications');
};

export const submitApplication = (applicationData) => {
    return apiClient.post('/vendor/applications', applicationData);
};