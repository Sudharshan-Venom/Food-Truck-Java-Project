import apiClient from './api';

/**
 * Fetches a paginated list of applications assigned to the current reviewer.
 * Supports sorting and searching.
 */
export const getAssignedApplications = (page = 0, size = 10, sort = 'application.submittedAt,desc', searchTerm = '') => {
    return apiClient.get(`/reviewer/applications/assigned?page=${page}&size=${size}&sort=${sort}&search=${searchTerm}`);
};

/**
 * Fetches a list of the reviewer's completed reviews (review history).
 */
export const getCompletedReviews = (page = 0, size = 10) => {
    // NOTE: This endpoint needs to be created on the backend.
    // It would fetch from the ReviewHistory entity for the current user.
    // For now, we will mock this or assume an endpoint exists.
    return apiClient.get(`/reviewer/reviews/completed?page=${page}&size=${size}`);
};

/**
 * Submits the review decision for an application.
 */
export const submitReview = (applicationId, reviewData) => {
    return apiClient.put(`/reviewer/applications/${applicationId}/status`, reviewData);
};