import apiClient from './api';

/**
 * Fetches a paginated list of inspections assigned to the current inspector.
 * Supports sorting and searching.
 */
export const getAssignedInspections = (page = 0, size = 10, sort = 'scheduledDate,asc', searchTerm = '') => {
    return apiClient.get(`/inspector/inspections/assigned?page=${page}&size=${size}&sort=${sort}&search=${searchTerm}`);
};

/**
 * Submits the final results for a completed inspection.
 */
export const submitInspectionResults = (inspectionId, resultData) => {
    return apiClient.post(`/inspector/inspections/${inspectionId}/execute`, resultData);
};