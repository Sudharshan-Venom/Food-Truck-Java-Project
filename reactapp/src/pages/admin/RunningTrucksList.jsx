import React, { useState, useEffect } from 'react';
import * as AdminService from '../../services/adminService';
import './Admin.css'; // This now contains all necessary styles

const RunningTrucksList = () => {
    const [trucks, setTrucks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [assigningTruck, setAssigningTruck] = useState(null); // State to control the modal

    const loadTrucks = () => {
        setIsLoading(true);
        AdminService.getRunningFoodTrucks()
            .then(res => setTrucks(res.data || []))
            .catch(err => console.error("Error fetching trucks:", err))
            .finally(() => setIsLoading(false));
    };

    useEffect(() => {
        loadTrucks();
    }, []);

    const handleAssignInspector = (vendorId, inspectorId) => {
        AdminService.assignInspector(vendorId, inspectorId)
            .then(() => {
                alert('Inspector assignment updated successfully!');
                setAssigningTruck(null); // Close the modal on success
                loadTrucks(); // Refresh the list
            })
            .catch(err => alert('Failed to assign inspector.'));
    };

    if (isLoading) return <p className="loading-text">Loading running food trucks...</p>;

    return (
        <div className="admin-list-container">
            <h2 className="admin-list-title">Approved & Running Food Trucks</h2>
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Truck Name</th>
                            <th>Cuisine</th>
                            <th>Inspection Status</th>
                            <th>Assigned Inspector</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {trucks.map(truck => (
                            <tr key={truck.applicationId}>
                                <td>{truck.truckName}</td>
                                <td>{truck.cuisineSpecialties}</td>
                                <td>
                                    <span className={`status-badge ${truck.inspectionStatus?.toLowerCase()}`}>
                                        {truck.inspectionStatus ? truck.inspectionStatus.replace('_', ' ') : 'Awaiting Assignment'}
                                    </span>
                                </td>
                                <td>{truck.inspectorName}</td>
                                <td>
                                    <button onClick={() => setAssigningTruck(truck)} className="action-button">
                                        Assign Inspector
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Render the modal if a truck has been selected for assignment */}
            {assigningTruck && 
                <AssignInspectorModal 
                    truck={assigningTruck} 
                    onClose={() => setAssigningTruck(null)}
                    onAssign={handleAssignInspector}
                />
            }
        </div>
    );
};

// Modal Component for assigning an inspector
const AssignInspectorModal = ({ truck, onClose, onAssign }) => {
    const [inspectors, setInspectors] = useState([]);
    const [selectedInspector, setSelectedInspector] = useState('');

    useEffect(() => {
        // Fetch the list of available inspectors when the modal opens
        AdminService.getAvailableInspectors().then(res => setInspectors(res.data || []));
    }, []);

    const handleAssign = () => {
        if (selectedInspector) {
            onAssign(truck.vendorId, selectedInspector);
        } else {
            alert('Please select an inspector.');
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3 className="modal-title">Assign Inspector for {truck.truckName}</h3>
                <select onChange={e => setSelectedInspector(e.target.value)} className="form-select">
                    <option value="">Select an Inspector</option>
                    {inspectors.map(i => <option key={i.id} value={i.id}>{i.username}</option>)}
                </select>
                <div className="modal-actions">
                    <button onClick={onClose} className="button secondary">Cancel</button>
                    <button onClick={handleAssign} className="button primary">Assign</button>
                </div>
            </div>
        </div>
    );
};

export default RunningTrucksList;