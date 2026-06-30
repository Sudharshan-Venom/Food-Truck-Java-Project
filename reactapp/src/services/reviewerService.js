import apiClient from './api';

/**
 * Fetches a paginated list of applications assigned to the current reviewer.
 */
export const getAssignedApplications = (page = 0, size = 10, sort = 'application.submittedAt,desc', searchTerm = '') => {
    return apiClient.get(`/reviewer/applications/assigned?page=${page}&size=${size}&sort=${sort}&search=${searchTerm}`);
};

/**
 * Fetches a list of the reviewer's completed reviews.
 * THIS IS THE CORRECTED URL PATH.
 */
export const getCompletedReviews = (page = 0, size = 10) => {
    return apiClient.get(`/reviewer/applications/reviews/completed?page=${page}&size=${size}`);
};

/**
 * Submits the review decision for an application.
 */
export const submitReview = (applicationId, reviewData) => {
    return apiClient.put(`/reviewer/applications/${applicationId}/status`, reviewData);
};