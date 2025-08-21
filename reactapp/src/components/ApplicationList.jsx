import React, { useEffect, useState } from "react";
import { getApplications, deleteApplication } from "../services/applicationService";
import { getUsers } from "../services/userService";
import { Link } from "react-router-dom";

const ApplicationList = () => {
  const [applications, setApplications] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadApplications();
    loadUsers();
  }, []);

  const loadApplications = () => {
    getApplications()
      .then(res => setApplications(res.data))
      .catch(err => console.error("Error fetching applications:", err));
  };

  const loadUsers = () => {
    getUsers()
      .then(res => setUsers(res.data))
      .catch(err => console.error("Error fetching users:", err));
  };

  const getVendorName = (vendorId) => {
    const vendor = users.find(u => u.id === vendorId);
    return vendor ? `${vendor.username} (${vendor.email})` : "Unknown Vendor";
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this application?")) {
      deleteApplication(id)
        .then(() => loadApplications())
        .catch(err => console.error("Error deleting application:", err));
    }
  };

  return (
    <div className="container">
      <h2>Applications</h2>
      <Link to="/applications/add" className="btn btn-primary">Add Application</Link>
      <table className="table mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Status</th>
            <th>Vendor</th>
            <th>Submitted At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map(app => (
            <tr key={app.id}>
              <td>{app.id}</td>
              <td>{app.status}</td>
              <td>{getVendorName(app.vendorId)}</td>
              <td>{app.submittedAt}</td>
              <td>
                <Link to={`/applications/edit/${app.id}`} className="btn btn-warning btn-sm me-2">Edit</Link>
                <button onClick={() => handleDelete(app.id)} className="btn btn-danger btn-sm">Delete</button>
              </td>
            </tr>
          ))}
          {applications.length === 0 && (
            <tr><td colSpan="5" className="text-center">No applications found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationList;
