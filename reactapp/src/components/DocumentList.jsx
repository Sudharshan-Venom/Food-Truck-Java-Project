import React, { useEffect, useState } from "react";
import { getDocuments, deleteDocument, getApplicationById } from "../services/documentService";
import { Link } from "react-router-dom";

const DocumentList = () => {
  const [documents, setDocuments] = useState([]);
  const [applicationsMap, setApplicationsMap] = useState({}); // cache

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = () => {
    getDocuments()
      .then(async res => {
        const docs = res.data;

        // Fetch application details for each unique applicationId
        const uniqueAppIds = [...new Set(docs.map(d => d.applicationId))];
        const appMap = {};

        for (const appId of uniqueAppIds) {
          if (appId) {
            try {
              const appRes = await getApplicationById(appId);
              appMap[appId] = appRes.data;
            } catch (err) {
              console.error(`Error fetching application ${appId}:`, err);
            }
          }
        }

        setApplicationsMap(appMap);
        setDocuments(docs);
      })
      .catch(err => console.error("Error fetching documents:", err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this document?")) {
      deleteDocument(id)
        .then(() => loadDocuments())
        .catch(err => console.error("Error deleting document:", err));
    }
  };

  return (
    <div className="container">
      <h2>Documents</h2>
      <Link to="/documents/add" className="btn btn-primary">Add Document</Link>
      <table className="table mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Type</th>
            <th>URL</th>
            <th>Application ID</th>
            <th>Application Status</th>
            <th>Vendor ID</th>
            <th>Uploaded At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {documents.map(doc => {
            const app = applicationsMap[doc.applicationId] || {};
            return (
              <tr key={doc.id}>
                <td>{doc.id}</td>
                <td>{doc.type}</td>
                <td>
                  <a href={doc.url} target="_blank" rel="noopener noreferrer">
                    View
                  </a>
                </td>
                <td>{doc.applicationId}</td>
                <td>{app.status || "—"}</td>
                <td>{app.vendorId || (app.vendor && app.vendor.id) || "—"}</td>
                <td>{doc.uploadedAt}</td>
                <td>
                  <button
                    onClick={() => handleDelete(doc.id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
          {documents.length === 0 && (
            <tr>
              <td colSpan="8" className="text-center">No documents found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DocumentList;
