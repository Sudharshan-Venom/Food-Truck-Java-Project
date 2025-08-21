import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Layout.css';

const Sidebar = () => {
    const { hasRole } = useAuth();

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                FoodTruck Portal
            </div>
            <nav className="sidebar-nav">
                {/* Vendor Links */}
                {hasRole('ROLE_VENDOR') && (
                    <NavLink to="/dashboard/vendor" className="sidebar-link">
                        Vendor Dashboard
                    </NavLink>
                )}
                {/* Admin Links */}
                {hasRole('ROLE_ADMIN') && (
                     <NavLink to="/dashboard/admin" className="sidebar-link">
                        Admin Dashboard
                    </NavLink>
                )}
                {/* Reviewer Links */}
                {hasRole('ROLE_REVIEWER') && (
                     <NavLink to="/dashboard/reviewer" className="sidebar-link">
                        Reviewer Dashboard
                    </NavLink>
                )}
                {/* Inspector Links */}
                {hasRole('ROLE_INSPECTOR') && (
                     <NavLink to="/dashboard/inspector" className="sidebar-link">
                        Inspector Dashboard
                    </NavLink>
                )}
                {/* Super Admin Links */}
                {hasRole('ROLE_SUPER_ADMIN') && (
                     <NavLink to="/dashboard/super-admin" className="sidebar-link">
                        Super Admin
                    </NavLink>
                )}
            </nav>
        </div>
    );
};

export default Sidebar;