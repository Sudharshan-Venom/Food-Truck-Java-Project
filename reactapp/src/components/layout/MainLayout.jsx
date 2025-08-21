import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import './Layout.css';

const MainLayout = () => {
    return (
        <div className="main-layout">
            <Sidebar />
            <div className="content-wrapper">
                <Navbar />
                <main className="main-content">
                    <Outlet /> {/* Renders the active dashboard component */}
                </main>
            </div>
        </div>
    );
};

export default MainLayout;