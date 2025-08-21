import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
import './Layout.css';

const Navbar = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const handleLogout = () => {
        AuthService.logout();
        navigate('/login');
    };

    return (
        <header className="navbar">
            <div className="navbar-content">
                <h1 className="navbar-title">Dashboard</h1>
                <div className="navbar-user-section">
                    <span className="navbar-welcome">Welcome, {user?.username}</span>
                    <button onClick={handleLogout} className="navbar-logout-button">
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;