import React, { useState } from 'react';
import AssignedApplications from './AssignedApplications';
import CompletedReviews from './CompletedReviews';
import './ReviewerDashboard.css'; // <-- ADD THIS LINE

const ReviewerDashboard = () => {
    const [activeTab, setActiveTab] = useState('assigned');

    const renderTabContent = () => {
        switch (activeTab) {
            case 'assigned':
                return <AssignedApplications />;
            case 'completed':
                return <CompletedReviews />; // This line was missing
            default:
                return <AssignedApplications />;
        }
    };

    return (
        <div>
            <h1 className="dashboard-title">Reviewer Dashboard</h1>
            <div className="dashboard-content">
                <div className="tab-nav-container">
                    <nav className="tab-nav">
                        <button 
                            onClick={() => setActiveTab('assigned')} 
                            className={`tab-button ${activeTab === 'assigned' ? 'active' : ''}`}
                        >
                            Assigned Tasks
                        </button>
                        <button 
                            onClick={() => setActiveTab('completed')} 
                            className={`tab-button ${activeTab === 'completed' ? 'active' : ''}`}
                        >
                            Completed Reviews
                        </button> 
                    </nav>
                </div>
                <div className="tab-content">
                    {renderTabContent()}
                </div>
            </div>
        </div>
    );
};

export default ReviewerDashboard;