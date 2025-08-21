import React, { useState, useEffect } from 'react';
import * as AdminService from '../../services/adminService';
import './AdminList.css'; // Import a shared CSS file for tables

const ApplicationList = () => {
    const [applications, setApplications] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    // Add state for search and sorting later

    useEffect(() => {
        loadApplications();
    }, []);

    const loadApplications = () => {
        AdminService.getAllApplications()
            .then(res => setApplications(res.data.content || []))
            .catch(err => console.error("Error fetching applications:", err))
            .finally(() => setIsLoading(false));
    };
    
    const handleAssignReviewer = (appId) => {
        const reviewerId = prompt("Enter the User ID of the reviewer to assign:");
        if (reviewerId) {
            AdminService.assignReviewer(appId, reviewerId)
                .then(() => {
                    alert('Reviewer assigned successfully!');
                    loadApplications(); // Refresh list
                })
                .catch(err => alert('Failed to assign reviewer.'));
        }
    };

    if (isLoading) return <p className="loading-text">Loading applications...</p>;

    return (
        <div className="list-container">
            <h2 className="list-title">Manage Applications</h2>
            {/* Add Search and Sort UI here */}
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Vendor</th>
                            <th>Status</th>
                            <th>Submitted</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {applications.map(app => (
                            <tr key={app.id}>
                                <td>{app.id}</td>
                                <td>{app.vendorName}</td>
                                <td>{app.status}</td>
                                <td>{new Date(app.submittedAt).toLocaleDateString()}</td>
                                <td>
                                    {app.status === 'SUBMITTED' && (
                                        <button onClick={() => handleAssignReviewer(app.id)} className="action-button">
                                            Assign Reviewer
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ApplicationList;