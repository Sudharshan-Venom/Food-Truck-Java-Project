import React, { useState, useEffect } from 'react';
import * as ApplicationService from '../../services/applicationService';
import * as LicenseService from '../../services/licenseService';
import './ApplicationStatus.css'; // Import the new CSS file

const ApplicationStatus = ({ refreshTrigger }) => {
    const [applications, setApplications] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        ApplicationService.getApplicationsForVendor()
            .then(response => setApplications(response.data || []))
            .catch(error => console.error("Error fetching applications:", error))
            .finally(() => setIsLoading(false));
    }, [refreshTrigger]); // Refreshes when a new app is submitted

    const handleDownload = (licenseId) => {
        LicenseService.downloadLicensePdf(licenseId)
            .catch(err => alert("Could not download license."));
    };

    if (isLoading) return <p className="loading-text">Loading application history...</p>;

    return (
        <div className="status-container">
            <h2 className="status-title">Application Status</h2>
            <div className="status-list">
                {applications.length > 0 ? applications.map(app => (
                    <div key={app.id} className="status-card">
                        <div className="card-info">
                            <p className="card-id">Application #{app.id}</p>
                            <p className="card-date">Submitted: {new Date(app.submittedAt).toLocaleDateString()}</p>
                        </div>
                        <div className="card-status-section">
                            <p className="card-status">{app.status.replace('_', ' ')}</p>
                            {app.status === 'APPROVED' && app.licenseId && (
                                <button onClick={() => handleDownload(app.licenseId)} className="download-button">
                                    Download License
                                </button>
                            )}
                        </div>
                    </div>
                )) : <p className="no-applications-text">You have not submitted any applications yet.</p>}
            </div>
        </div>
    );
};

export default ApplicationStatus;