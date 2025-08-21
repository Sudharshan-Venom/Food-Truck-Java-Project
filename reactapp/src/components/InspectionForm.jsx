import React, { useState } from "react";
import { addInspection } from "../services/inspectionService";
import { useNavigate } from "react-router-dom";

const InspectionForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    applicationId: "",
    inspectorId: "",
    inspectionDate: "",
    reportDetails: "",
    completed: false,
    geoTagPhotoUrl: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addInspection(formData)
      .then(() => navigate("/inspections"))
      .catch(err => console.error("Error adding inspection:", err));
  };

  return (
    <div className="container">
      <h2>Add Inspection</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Application ID</label>
          <input
            type="number"
            name="applicationId"
            className="form-control"
            value={formData.applicationId}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label>Inspector ID</label>
          <input
            type="number"
            name="inspectorId"
            className="form-control"
            value={formData.inspectorId}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label>Inspection Date</label>
          <input
            type="date"
            name="inspectionDate"
            className="form-control"
            value={formData.inspectionDate}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label>Report Details</label>
          <textarea
            name="reportDetails"
            className="form-control"
            value={formData.reportDetails}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <div className="mb-3">
          <label>Geo Tag Photo URL</label>
          <input
            type="text"
            name="geoTagPhotoUrl"
            className="form-control"
            value={formData.geoTagPhotoUrl}
            onChange={handleChange}
          />
        </div>
        <div className="form-check mb-3">
          <input
            type="checkbox"
            name="completed"
            className="form-check-input"
            checked={formData.completed}
            onChange={handleChange}
          />
          <label className="form-check-label">Completed</label>
        </div>
        <button type="submit" className="btn btn-success">Save</button>
      </form>
    </div>
  );
};

export default InspectionForm;
