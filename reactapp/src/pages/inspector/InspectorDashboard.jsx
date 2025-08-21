import React, { useState } from 'react';
import InspectorTaskList from './InspectorTaskList';
import InspectorProfile from './InspectorProfile';
import '../admin/AdminDashboard.css'; // Reusing the admin dashboard's CSS

const InspectorDashboard = () => {
    const [activeTab, setActiveTab] = useState('tasks');

    const renderTabContent = () => {
        switch (activeTab) {
            case 'tasks':
                return <InspectorTaskList />;
            case 'profile':
                return <InspectorProfile />;
            default:
                return <InspectorTaskList />;
        }
    };

    return (
        <div>
            <h1 className="dashboard-title">Inspector Dashboard</h1>
            <div className="dashboard-content">
                <div className="tab-nav-container">
                    <nav className="tab-nav">
                        <button
                            onClick={() => setActiveTab('tasks')}
                            className={`tab-button ${activeTab === 'tasks' ? 'active' : ''}`}
                        >
                            Assigned Tasks
                        </button>
                        <button
                            onClick={() => setActiveTab('profile')}
                            className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}
                        >
                            My Profile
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

export default InspectorDashboard;