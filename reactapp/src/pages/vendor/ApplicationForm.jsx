import React, { useState } from 'react';
import * as ApplicationService from '../../services/applicationService';
import './ApplicationForm.css'; // Import the new CSS file

const ApplicationForm = ({ onApplicationSubmit }) => {
    const [formData, setFormData] = useState({ businessLicenseNumber: '', healthPermitId: '', vehicleRegistration: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setMessage('');
        ApplicationService.submitApplication(formData)
            .then(() => {
                setMessage({ type: 'success', text: 'Application submitted successfully!' });
                setFormData({ businessLicenseNumber: '', healthPermitId: '', vehicleRegistration: '' });
                if (onApplicationSubmit) {
                    setTimeout(onApplicationSubmit, 1500); // Wait for message to be seen
                }
            })
            .catch(() => setMessage({ type: 'error', text: 'Submission failed. Please try again.' }))
            .finally(() => setIsSubmitting(false));
    };

    return (
        <div className="form-container">
            <h2 className="form-title">New Application</h2>
            <form onSubmit={handleSubmit} className="application-form">
                <div className="input-group">
                    <label className="form-label">Business License Number</label>
                    <input type="text" name="businessLicenseNumber" value={formData.businessLicenseNumber} onChange={handleChange} required className="form-input" />
                </div>
                <div className="input-group">
                    <label className="form-label">Health Permit ID</label>
                    <input type="text" name="healthPermitId" value={formData.healthPermitId} onChange={handleChange} required className="form-input" />
                </div>
                <div className="input-group">
                    <label className="form-label">Vehicle Registration</label>
                    <input type="text" name="vehicleRegistration" value={formData.vehicleRegistration} onChange={handleChange} required className="form-input" />
                </div>
                <button type="submit" disabled={isSubmitting} className="form-button">
                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
                {message && (
                    <p className={`form-message ${message.type === 'success' ? 'success' : 'error'}`}>
                        {message.text}
                    </p>
                )}
            </form>
        </div>
    );
};

export default ApplicationForm;