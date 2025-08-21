import React, { useState, useEffect, useCallback } from 'react'; // 1. Import useCallback
import * as InspectorService from '../../services/inspectionService';
import './InspectorTaskList.css';

const InspectorTaskList = () => {
    const [inspections, setInspections] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // 2. Wrap the function in useCallback
    const loadInspections = useCallback(() => {
        setIsLoading(true);
        InspectorService.getAssignedInspections(0, 10, 'scheduledDate,asc', searchTerm)
            .then(res => setInspections(res.data.content || []))
            .catch(err => console.error("Error fetching inspections:", err))
            .finally(() => setIsLoading(false));
    }, [searchTerm]); // It only re-creates the function if searchTerm changes

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            loadInspections();
        }, 500);
        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm, loadInspections]); // 3. Add loadInspections to the dependency array

    const handleInspectionSubmit = (inspectionId, resultData) => {
        InspectorService.submitInspectionResults(inspectionId, resultData)
            .then(() => {
                alert('Inspection results submitted successfully!');
                loadInspections(); // Refresh the list
            })
            .catch(err => alert('Failed to submit results.'));
    };

    if (isLoading) return <p className="loading-text">Loading assigned inspections...</p>;

    return (
        <div className="list-container">
            <h2 className="list-title">Assigned Inspections</h2>
            <input
                type="text"
                placeholder="Search by truck name or region..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
            />
            <div className="task-list">
                {inspections.length > 0 ? inspections.map(insp => (
                    <InspectionTask key={insp.id} inspection={insp} onSubmit={handleInspectionSubmit} />
                )) : <p className="no-items-text">No inspections are currently assigned to you.</p>}
            </div>
        </div>
    );
};

// Sub-component for a single inspection task and its form
const InspectionTask = ({ inspection, onSubmit }) => {
    const [status, setStatus] = useState('COMPLETED');
    const [description, setDescription] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const results = { notes: description };
        onSubmit(inspection.id, { status, results, photoUrls: [] });
    };
    
    return (
        <div className="task-card-inspector">
            <div className="task-header">
                <h3 className="task-title">Application #{inspection.application.id}</h3>
                <p className="task-subtitle">Scheduled: {inspection.scheduledDate || 'Not set'}</p>
            </div>
            <form onSubmit={handleSubmit} className="task-form">
                <div className="input-group">
                    <label className="form-label">Description / Notes</label>
                    <textarea
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        rows="3"
                        required
                        className="form-textarea"
                    ></textarea>
                </div>
                <div className="form-actions">
                    <label className="form-label">Final Status:</label>
                    <select value={status} onChange={e => setStatus(e.target.value)} className="form-select">
                        <option value="COMPLETED">Pass</option>
                        <option value="FAILED">Fail</option>
                    </select>
                    <button type="submit" className="button primary-button">
                        Submit Results
                    </button>
                </div>
            </form>
        </div>
    );
};

export default InspectorTaskList;