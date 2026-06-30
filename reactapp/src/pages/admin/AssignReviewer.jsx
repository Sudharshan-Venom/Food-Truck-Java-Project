import React, { useState, useEffect } from 'react';
import * as AdminService from '../../services/adminService';
import './Admin.css';

const AssignReviewer = () => {
    const [applications, setApplications] = useState([]);
    const [reviewers, setReviewers] = useState([]);

    const loadData = () => {
        // CORRECTED: Call the function for pending applications
        AdminService.getPendingApplications().then(res => setApplications(res.data || []));
        AdminService.getAvailableReviewers().then(res => setReviewers(res.data || []));
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleAssign = (appId, reviewerId) => {
        AdminService.assignReviewer(appId, reviewerId).then(() => {
            loadData(); // Refresh the list
        });
    };

    return (
        <div className="admin-list-container">
            <h2 className="admin-list-title">Pending Applications</h2>
            <div className="table-wrapper">
                <table className="data-table modern">
                    <thead>
                        <tr>
                            <th>Vendor</th>
                            <th>Truck Name</th>
                            <th>Assign Reviewer</th>
                        </tr>
                    </thead>
                    <tbody>
                        {applications.map(app => (
                            <tr key={app.applicationId}>
                                <td>{app.vendorUsername}</td>
                                <td>{app.truckName || 'N/A'}</td>
                                <td>
                                    <select 
                                        className="assign-select"
                                        onChange={(e) => handleAssign(app.applicationId, e.target.value)}
                                        value={app.assignedReviewer || ""}
                                    >
                                        <option value="" disabled>Select Reviewer</option>
                                        {reviewers.map(r => <option key={r.id} value={r.id}>{r.username}</option>)}
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AssignReviewer;