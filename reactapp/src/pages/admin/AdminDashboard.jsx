import React, { useState } from 'react';
import ApplicationList from './ApplicationList';
import RunningTrucksList from './RunningTrucksList';
import './AdminDashboard.css'; // Import the new CSS file

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('applications');

    const renderTabContent = () => {
        switch (activeTab) {
            case 'applications':
                return <ApplicationList />;
            case 'trucks':
                return <RunningTrucksList />;
            default:
                return <ApplicationList />;
        }
    };

    return (
        <div>
            <h1 className="dashboard-title">Admin Dashboard</h1>
            <div className="dashboard-content">
                <div className="tab-nav-container">
                    <nav className="tab-nav">
                        <button
                            onClick={() => setActiveTab('applications')}
                            className={`tab-button ${activeTab === 'applications' ? 'active' : ''}`}
                        >
                            Manage Applications
                        </button>
                        <button
                            onClick={() => setActiveTab('trucks')}
                            className={`tab-button ${activeTab === 'trucks' ? 'active' : ''}`}
                        >
                            Running Food Trucks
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

export default AdminDashboard;