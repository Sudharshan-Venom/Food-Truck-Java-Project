import React, { useState, useEffect, useCallback } from 'react';
import * as AdminService from '../../services/adminService';
import './AdminList.css'; 

const ApplicationList = () => {
    const [page, setPage] = useState({ content: [], totalPages: 0, number: 0 });
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [sort, setSort] = useState('submittedAt,desc');
    const [assigningApp, setAssigningApp] = useState(null);

    const loadApplications = useCallback((currentPage = 0) => {
        setIsLoading(true);
        AdminService.getAllApplications(currentPage, 10, sort, searchTerm)
            .then(res => setPage(res.data))
            .catch(err => console.error("Error fetching applications:", err))
            .finally(() => setIsLoading(false));
    }, [sort, searchTerm]);

    useEffect(() => {
        loadApplications(0); // Load the first page on initial render or when search/sort changes
    }, [loadApplications]);

    const handleAssignReviewer = (appId, reviewerId) => {
        AdminService.assignReviewer(appId, reviewerId)
            .then(() => {
                alert('Reviewer assigned successfully!');
                setAssigningApp(null);
                loadApplications(page.number); // Refresh the current page
            })
            .catch(err => alert('Failed to assign reviewer.'));
    };
    
    const handlePageChange = (newPage) => {
        loadApplications(newPage);
    };

    if (isLoading) return <p className="loading-text">Loading applications...</p>;

    return (
        <div className="admin-list-container">
            <h2 className="admin-list-title">Manage Applications</h2>
            
            <div className="controls-container">
                <input 
                    type="text" 
                    placeholder="Search applications..." 
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="search-input"
                />
                <select 
                    onChange={e => setSort(e.target.value)} 
                    value={sort}
                    className="sort-select"
                >
                    <option value="submittedAt,desc">Newest First</option>
                    <option value="submittedAt,asc">Oldest First</option>
                    <option value="status,asc">Status (A-Z)</option>
                </select>
            </div>

            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Vendor</th>
                            <th>Status</th>
                            <th>Assigned To</th> {/* <-- NEW COLUMN */}
                            <th>Submitted</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {page.content.map(app => (
                            <tr key={app.id}>
                                <td>{app.id}</td>
                                <td>{app.vendorName}</td>
                                <td>{app.status}</td>
                                {/* Display the reviewer's name if it exists */}
                                <td>{app.reviewerName || 'N/A'}</td>
                                <td>{new Date(app.submittedAt).toLocaleDateString()}</td>
                                <td>
                                    {/* Only show the button if the app is waiting for a reviewer */}
                                    {app.status === 'SUBMITTED' ? (
                                        <button onClick={() => setAssigningApp(app)} className="action-button">
                                            Assign Reviewer
                                        </button>
                                    ) : (
                                        <span className="status-text">Processed</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination Controls */}
            <div className="pagination-controls">
                 <button onClick={() => handlePageChange(page.number - 1)} disabled={page.number === 0}>
                    Previous
                </button>
                <span>Page {page.number + 1} of {page.totalPages}</span>
                <button onClick={() => handlePageChange(page.number + 1)} disabled={page.number >= page.totalPages - 1}>
                    Next
                </button>
            </div>

            {assigningApp && 
                <AssignReviewerModal 
                    application={assigningApp} 
                    onClose={() => setAssigningApp(null)}
                    onAssign={handleAssignReviewer}
                />
            }
        </div>
    );
};

// The modal component does not need to be changed
const AssignReviewerModal = ({ application, onClose, onAssign }) => {
    const [reviewers, setReviewers] = useState([]);
    const [selectedReviewer, setSelectedReviewer] = useState('');

    useEffect(() => {
        AdminService.getAvailableReviewers().then(res => setReviewers(res.data));
    }, []);

    const handleAssign = () => {
        if (selectedReviewer) {
            onAssign(application.id, selectedReviewer);
        } else {
            alert('Please select a reviewer.');
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3 className="modal-title">Assign Reviewer for App #{application.id}</h3>
                <select onChange={e => setSelectedReviewer(e.target.value)} className="form-select">
                    <option value="">Select a Reviewer</option>
                    {reviewers.map(r => <option key={r.id} value={r.id}>{r.username}</option>)}
                </select>
                <div className="modal-actions">
                    <button onClick={onClose} className="button secondary">Cancel</button>
                    <button onClick={handleAssign} className="button primary">Assign</button>
                </div>
            </div>
        </div>
    );
};

export default ApplicationList;