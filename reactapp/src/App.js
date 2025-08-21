import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
// You will create these dashboard components in the next steps
import VendorDashboard from './pages/vendor/VendorDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import ReviewerDashboard from './pages/reviewer/ReviewerDashboard';
import InspectorDashboard from './pages/inspector/InspectorDashboard';
import SuperAdminDashboard from './pages/super-admin/SuperAdminDashboard';

const App = () => {
    return (
        <Router>
            <Routes>
                {/* --- Public Routes --- */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />

                {/* --- Protected Routes --- */}
                <Route path="/dashboard" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
                    <Route path="vendor" element={<VendorDashboard />} />
                    <Route path="admin" element={<AdminDashboard />} />
                    <Route path="reviewer" element={<ReviewerDashboard />} />
                    <Route path="inspector" element={<InspectorDashboard />} />
                    <Route path="super-admin" element={<SuperAdminDashboard />} />
                </Route>
            </Routes>
        </Router>
    );
};

export default App;