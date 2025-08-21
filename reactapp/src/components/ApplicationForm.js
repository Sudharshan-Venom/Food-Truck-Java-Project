import React, { useEffect, useState } from "react";
import { createApplication, getApplicationById, updateApplication } from "../services/applicationService";
import { getUsers } from "../services/userService";
import { useNavigate, useParams } from "react-router-dom";

const ApplicationForm = () => {
  const statusOptions = ["DRAFT", "SUBMITTED", "UNDER_REVIEW", "APPROVED", "REJECTED"];

  const [status, setStatus] = useState("DRAFT");
  const [vendorId, setVendorId] = useState("");
  const [submittedAt, setSubmittedAt] = useState("");
  const [vendors, setVendors] = useState([]);
  
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    loadVendors();
    if (id) {
      getApplicationById(id)
        .then(res => {
          setStatus(res.data.status);
          setVendorId(res.data.vendorId);
          setSubmittedAt(res.data.submittedAt);
        })
        .catch(err => console.error("Error fetching application:", err));
    }
  }, [id]);

  const loadVendors = () => {
    getUsers()
      .then(res => setVendors(res.data))
      .catch(err => console.error("Error fetching vendors:", err));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const application = {
      status,
      vendorId,
      submittedAt: id ? submittedAt : new Date().toISOString()
    };

    if (id) {
      updateApplication(id, application)
        .then(() => navigate("/applications"))
        .catch(err => console.error("Error updating application:", err));
    } else {
      createApplication(application)
        .then(() => navigate("/applications"))
        .catch(err => console.error("Error creating application:", err));
    }
  };

  return (
    <div className="container">
      <h2>{id ? "Edit Application" : "Add Application"}</h2>
      <form onSubmit={handleSubmit}>
        
        <div className="mb-3">
          <label>Status</label>
          <select className="form-control" value={status} onChange={(e) => setStatus(e.target.value)} required>
            {statusOptions.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label>Vendor</label>
          <select className="form-control" value={vendorId} onChange={(e) => setVendorId(e.target.value)} required>
            <option value="">Select Vendor</option>
            {vendors.map(v => (
              <option key={v.id} value={v.id}>{v.username} ({v.email})</option>
            ))}
          </select>
        </div>

        {id && (
          <div className="mb-3">
            <label>Submitted At</label>
            <input type="text" className="form-control" value={submittedAt} readOnly />
          </div>
        )}

        <button type="submit" className="btn btn-success">{id ? "Update" : "Create"}</button>
      </form>
    </div>
  );
};

export default ApplicationForm;
