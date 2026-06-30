import React, { useState, useEffect } from 'react';
import * as ReviewerService from '../../services/reviewerService';
import './AssignedApplications.css';

const AssignedApplications = () => {
    const [applications, setApplications] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedApp, setSelectedApp] = useState(null);

    const loadAssignedApps = () => {
        setIsLoading(true);
        ReviewerService.getAssignedApplications()
            .then(res => setApplications(res.data.content || []))
            .catch(err => console.error("Error fetching applications:", err))
            .finally(() => setIsLoading(false));
    };

    useEffect(() => {
        loadAssignedApps();
    }, []);

   const handleReviewSubmit = (appId, reviewData) => {
    ReviewerService.submitReview(appId, reviewData)
        .then(() => {
            alert('Review submitted successfully!');
            setSelectedApp(null);
            // THIS IS THE CHANGE: Just reload the list.
            loadAssignedApps(); 
        })
        .catch(err => alert('Failed to submit review.'));
};
    // In src/pages/reviewer/AssignedApplications.jsx



    if (isLoading) return <p className="loading-text">Loading assigned applications...</p>;

    return (
        <div className="list-container">
            <h2 className="list-title">Assigned Applications</h2>
            <div className="task-list">
                {applications.length > 0 ? applications.map(app => (
                    <div key={app.id} className="task-card">
                        <div>
                            <p className="task-card-title">Application #{app.id} for {app.vendorInfo.truckName}</p>
                            <p className="task-card-subtitle">Submitted: {new Date(app.submittedAt).toLocaleDateString()}</p>
                        </div>
                        <button onClick={() => setSelectedApp(app)} className="action-button">
                            Review
                        </button>
                    </div>
                )) : <p className="no-items-text">No applications are currently assigned to you.</p>}
            </div>

            {selectedApp && (
                <div className="modal-overlay">
                    <ReviewDecisionForm
                        application={selectedApp}
                        onSubmit={handleReviewSubmit}
                        onClose={() => setSelectedApp(null)}
                    />
                </div>
            )}
        </div>
    );
};

// This is the form that appears in the modal
const ReviewDecisionForm = ({ application, onSubmit, onClose }) => {
    const [action, setAction] = useState('APPROVED');
    const [comments, setComments] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (action === 'REJECTED' && !comments.trim()) {
            alert('Comments are required for rejection.');
            return;
        }
        onSubmit(application.id, { newStatus: action, comments });
    };

    return (
        <div className="modal-content">
            <h3 className="modal-title">Review Application #{application.id}</h3>
            
            {/* === THIS SECTION IS NEW === */}
            <div className="modal-details-grid">
                <div className="detail-item">
                    <span className="detail-label">Truck Name:</span>
                    <span className="detail-value">{application.vendorInfo.truckName || 'N/A'}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Vendor Username:</span>
                    <span className="detail-value">{application.vendorInfo.username || 'N/A'}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Cuisine:</span>
                    <span className="detail-value">{application.vendorInfo.cuisineSpecialties || 'N/A'}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">License Number:</span>
                    <span className="detail-value">{application.applicationData.businessLicenseNumber || 'N/A'}</span>
                </div>
            </div>
            {/* === END NEW SECTION === */}

            <form onSubmit={handleSubmit} className="modal-form">
                <div className="input-group">
                    <label className="form-label">Decision</label>
                    <select value={action} onChange={e => setAction(e.target.value)} className="form-select">
                        <option value="APPROVED">Approve</option>
                        <option value="REJECTED">Reject</option>
                    </select>
                </div>
                <div className="input-group">
                    <label className="form-label">Comments {action === 'REJECTED' && <span className="required-star">*</span>}</label>
                    <textarea value={comments} onChange={e => setComments(e.target.value)} rows="3" className="form-textarea"></textarea>
                </div>
                <div className="modal-actions">
                    <button type="button" onClick={onClose} className="button secondary-button">Cancel</button>
                    <button type="submit" className="button primary-button">Submit Decision</button>
                </div>
            </form>
        </div>
    );
};

export default AssignedApplications;