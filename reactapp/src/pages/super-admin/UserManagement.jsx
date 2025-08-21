import React, { useState, useEffect } from 'react';
import * as SuperAdminService from '../../services/superAdminService';
import './UserManagement.css'; // Import the new CSS file

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    // Add state for search, pagination, and edit modal later

    const loadUsers = () => {
        setIsLoading(true);
        SuperAdminService.getAllUsers()
            .then(res => setUsers(res.data || []))
            .catch(err => console.error("Error loading users:", err))
            .finally(() => setIsLoading(false));
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const handleDeleteUser = (userId) => {
        if (window.confirm("Are you sure you want to permanently delete this user?")) {
            SuperAdminService.deleteUser(userId)
                .then(() => {
                    alert('User deleted successfully.');
                    loadUsers(); // Refresh the list
                })
                .catch(err => alert('Failed to delete user.'));
        }
    };
    
    const handleEditRoles = (user) => {
        const newRoles = prompt("Enter new roles, comma-separated (e.g., ROLE_ADMIN,ROLE_REVIEWER)", user.roles.map(r => r.name).join(','));
        if (newRoles) {
            SuperAdminService.updateUserRoles(user.id, newRoles.split(',').map(r => r.trim()))
                .then(() => {
                    alert('Roles updated successfully!');
                    loadUsers();
                })
                .catch(err => alert('Failed to update roles.'));
        }
    };

    if (isLoading) return <p className="loading-text">Loading users...</p>;

    return (
        <div className="list-container">
            <h2 className="list-title">User Management</h2>
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Roles</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                                <td>
                                    {user.roles.map(role => role.name.replace('ROLE_', '')).join(', ')}
                                </td>
                                <td className="actions-cell">
                                    <button onClick={() => handleEditRoles(user)} className="action-button edit-button">
                                        Edit Roles
                                    </button>
                                    <button onClick={() => handleDeleteUser(user.id)} className="action-button delete-button">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagement;