import axios from "axios";

const DOCUMENTS_API_URL = "http://localhost:8080/api/documents";
const APPLICATIONS_API_URL = "http://localhost:8080/applications";

export const getDocuments = () => axios.get(DOCUMENTS_API_URL);

export const getDocumentById = (id) => axios.get(`${DOCUMENTS_API_URL}/${id}`);

export const getDocumentsByApplication = (applicationId) =>
  axios.get(`${DOCUMENTS_API_URL}/application/${applicationId}`);

export const addDocument = (document) => axios.post(DOCUMENTS_API_URL, document);

export const deleteDocument = (id) => axios.delete(`${DOCUMENTS_API_URL}/${id}`);

// New: get application details
export const getApplicationById = (id) =>
  axios.get(`${APPLICATIONS_API_URL}/${id}`);
