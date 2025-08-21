import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
    const [message, setMessage] = useState('');
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (storedUser) {
            setUser(storedUser);
            const roles = storedUser.roles;
            let dashboardUrl = '';

            if (roles.includes('VENDOR')) {
                dashboardUrl = '/api/dashboard/vendor';
            } else if (roles.includes('ADMIN')) {
                dashboardUrl = '/api/dashboard/admin';
            } else if (roles.includes('SUPERADMIN')) {
                dashboardUrl = '/api/dashboard/superadmin';
            } else if (roles.includes('INSPECTOR')) {
                dashboardUrl = '/api/dashboard/inspector';
            }

            if (dashboardUrl) {
                axios.get(dashboardUrl, {
                    headers: {
                        'Authorization': `Bearer ${storedUser.token}`
                    }
                })
                .then(response => {
                    setMessage(response.data);
                })
                .catch(error => {
                    console.error('Error fetching dashboard data:', error);
                    setMessage('You do not have permission to view this dashboard.');
                });
            }
        }
    }, []);

    return (
        <div>
            <h2>Dashboard</h2>
            {user ? (
                <div>
                    <h3>Welcome, {user.username}!</h3>
                    <p>{message}</p>
                </div>
            ) : (
                <p>Please log in to view the dashboard.</p>
            )}
        </div>
    );
};

export default Dashboard;