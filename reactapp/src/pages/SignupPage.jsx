import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthService from '../services/authService';
import './AuthForm.css'; // Import the shared styles

const SignupPage = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            await AuthService.signup(formData);
            // On successful signup, redirect to the login page with a success message
            navigate('/login', { state: { message: 'Registration successful! Please log in.' } });
        } catch (err) {
            setError(err.response?.data || 'Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-form-wrapper">
                <h2 className="auth-title">Create Your Account</h2>
                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="input-group">
                        <label className="input-label">Username</label>
                        <input type="text" name="username" onChange={handleChange} required className="auth-input" />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Email Address</label>
                        <input type="email" name="email" onChange={handleChange} required className="auth-input" />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <input type="password" name="password" minLength="8" onChange={handleChange} required className="auth-input" />
                    </div>
                    {error && <p className="error-message">{error}</p>}
                    <button type="submit" disabled={isLoading} className="auth-button">
                        {isLoading ? 'Registering...' : 'Register'}
                    </button>
                </form>
                <p className="redirect-link">
                    Already have an account? <Link to="/login">Log in</Link>
                </p>
            </div>
        </div>
    );
};

export default SignupPage;