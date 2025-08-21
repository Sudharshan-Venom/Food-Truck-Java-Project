import React, { useState } from 'react';
import UserManagement from './UserManagement';
import AuditLogList from './AuditLogList';

const SuperAdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('users');

    const renderTabContent = () => {
        switch (activeTab) {
            case 'users':
                return <UserManagement />;
            case 'logs':
                return <AuditLogList />;
            default:
                return <UserManagement />;
        }
    };

    const getTabClass = (tabName) => {
        return activeTab === tabName
            ? 'bg-accent text-white'
            : 'text-highlight hover:bg-secondary';
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-6">Super Admin Dashboard</h1>
            <div className="bg-primary p-6 rounded-lg shadow-lg">
                <div className="mb-6 border-b border-secondary">
                    <nav className="-mb-px flex space-x-6">
                        <button onClick={() => setActiveTab('users')} className={`py-3 px-4 font-medium text-sm rounded-t-md ${getTabClass('users')}`}>
                            User Management
                        </button>
                        <button onClick={() => setActiveTab('logs')} className={`py-3 px-4 font-medium text-sm rounded-t-md ${getTabClass('logs')}`}>
                            Audit Logs
                        </button>
                    </nav>
                </div>
                <div>
                    {renderTabContent()}
                </div>
            </div>
        </div>
    );
};

export default SuperAdminDashboard;