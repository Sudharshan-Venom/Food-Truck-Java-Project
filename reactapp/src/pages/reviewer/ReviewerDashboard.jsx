import React, { useState } from 'react';
import AssignedApplications from './AssignedApplications';
// We will create this component later if needed
// import CompletedReviews from './CompletedReviews'; 
import '../admin/AdminDashboard.css'; // Reusing the admin dashboard's CSS

const ReviewerDashboard = () => {
    const [activeTab, setActiveTab] = useState('assigned');

    const renderTabContent = () => {
        switch (activeTab) {
            case 'assigned':
                return <AssignedApplications />;
            // case 'completed':
            //     return <CompletedReviews />;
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
                        {/* <button 
                            onClick={() => setActiveTab('completed')} 
                            className={`tab-button ${activeTab === 'completed' ? 'active' : ''}`}
                        >
                            Completed Reviews
                        </button> 
                        */}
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