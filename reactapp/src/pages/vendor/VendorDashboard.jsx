import React, { useState } from 'react';
import VendorProfile from './VendorProfile';
import ApplicationForm from './ApplicationForm';
import ApplicationStatus from './ApplicationStatus';
import './VendorDashboard.css'; // Import the new CSS file

const VendorDashboard = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const handleApplicationSubmit = () => {
        // Trigger a refresh of the status list and switch to that tab
        setRefreshTrigger(prev => prev + 1);
        setActiveTab('status');
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'profile':
                return <VendorProfile />;
            case 'application':
                return <ApplicationForm onApplicationSubmit={handleApplicationSubmit} />;
            case 'status':
                return <ApplicationStatus refreshTrigger={refreshTrigger} />;
            default:
                return <VendorProfile />;
        }
    };

    return (
        <div>
            <h1 className="dashboard-title">Vendor Dashboard</h1>
            <div className="dashboard-content">
                <div className="tab-nav-container">
                    <nav className="tab-nav">
                        <button 
                            onClick={() => setActiveTab('profile')} 
                            className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}
                        >
                            My Profile
                        </button>
                        <button 
                            onClick={() => setActiveTab('application')} 
                            className={`tab-button ${activeTab === 'application' ? 'active' : ''}`}
                        >
                            Submit Application
                        </button>
                        <button 
                            onClick={() => setActiveTab('status')} 
                            className={`tab-button ${activeTab === 'status' ? 'active' : ''}`}
                        >
                            Application Status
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

export default VendorDashboard;