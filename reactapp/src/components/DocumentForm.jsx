import React, { useState } from "react";
import { addDocument } from "../services/documentService";
import { useNavigate } from "react-router-dom";

const DocumentForm = () => {
  const [type, setType] = useState("");
  const [url, setUrl] = useState("");
  const [applicationId, setApplicationId] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newDocument = {
      type,
      url,
      applicationId,
      uploadedAt: new Date().toISOString()
    };

    addDocument(newDocument)
      .then(() => navigate("/documents"))
      .catch(err => console.error("Error adding document:", err));
  };

  return (
    <div className="container">
      <h2>Add Document</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Type</label>
          <input
            type="text"
            className="form-control"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>URL</label>
          <input
            type="text"
            className="form-control"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Application ID</label>
          <input
            type="number"
            className="form-control"
            value={applicationId}
            onChange={(e) => setApplicationId(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-success">Save</button>
      </form>
    </div>
  );
};

export default DocumentForm;
