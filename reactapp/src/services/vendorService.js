import apiClient from './api';

export const getProfile = () => {
    return apiClient.get('/vendor/profile');
};

export const createOrUpdateProfile = (profileData) => {
    // This single endpoint handles both creating and updating
    return apiClient.put('/vendor/profile', profileData);
};