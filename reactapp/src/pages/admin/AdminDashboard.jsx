import React, { useState } from 'react';
import AssignReviewer from './AssignReviewer';
import AssignInspector from './AssignInspector';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('reviewer');

    return (
        <div>
            <h1 className="dashboard-title">Admin Dashboard</h1>
            <div className="dashboard-content">
                <div className="tab-nav-container">
                    <nav className="tab-nav">
                        <button
                            onClick={() => setActiveTab('reviewer')}
                            className={`tab-button ${activeTab === 'reviewer' ? 'active' : ''}`}
                        >
                            Assign Reviewer
                        </button>
                        <button
                            onClick={() => setActiveTab('inspector')}
                            className={`tab-button ${activeTab === 'inspector' ? 'active' : ''}`}
                        >
                            Assign Inspector
                        </button>
                    </nav>
                </div>
                <div className="tab-content">
                    {activeTab === 'reviewer' ? <AssignReviewer /> : <AssignInspector />}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;