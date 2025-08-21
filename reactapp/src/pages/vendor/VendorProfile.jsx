import React, { useState, useEffect } from 'react';
import * as VendorService from '../../services/vendorService';
import './VendorProfile.css'; // Import the new CSS file

const VendorProfile = () => {
    const [profile, setProfile] = useState({ name: '', cuisineSpecialties: '', operatingRegion: '', menuHighlights: '', phoneNumber: '' });
    const [isLoading, setIsLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        VendorService.getProfile()
            .then(response => {
                if (response.data) setProfile(response.data);
            })
            .catch(error => console.error("Error fetching profile:", error))
            .finally(() => setIsLoading(false));
    }, []);

    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage('');
        VendorService.createOrUpdateProfile(profile)
            .then(() => setMessage({ type: 'success', text: 'Profile updated successfully!' }))
            .catch(() => setMessage({ type: 'error', text: 'Failed to update profile.' }));
    };

    if (isLoading) return <p className="loading-text">Loading profile...</p>;

    return (
        <div className="profile-container">
            <h2 className="profile-title">My Profile</h2>
            <form onSubmit={handleSubmit} className="profile-form">
                <div className="input-group">
                    <label className="profile-label">Food Truck Name</label>
                    <input type="text" name="name" value={profile.name} onChange={handleChange} required className="profile-input" />
                </div>
                <div className="input-group">
                    <label className="profile-label">Cuisine Specialties</label>
                    <input type="text" name="cuisineSpecialties" value={profile.cuisineSpecialties} onChange={handleChange} className="profile-input" />
                </div>
                <div className="input-group">
                    <label className="profile-label">Operating Region</label>
                    <input type="text" name="operatingRegion" value={profile.operatingRegion} onChange={handleChange} className="profile-input" />
                </div>
                <div className="input-group">
                    <label className="profile-label">Phone Number</label>
                    <input type="tel" name="phoneNumber" value={profile.phoneNumber} onChange={handleChange} required className="profile-input" />
                </div>
                <div className="input-group">
                    <label className="profile-label">Menu Highlights</label>
                    <textarea name="menuHighlights" value={profile.menuHighlights} onChange={handleChange} rows="3" className="profile-input"></textarea>
                </div>
                <button type="submit" className="profile-button">
                    Save Profile
                </button>
                {message && (
                    <p className={`profile-message ${message.type === 'success' ? 'success' : 'error'}`}>
                        {message.text}
                    </p>
                )}
            </form>
        </div>
    );
};

export default VendorProfile;