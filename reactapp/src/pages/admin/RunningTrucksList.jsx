import React, { useState, useEffect } from 'react';
import * as AdminService from '../../services/adminService';
import './AdminList.css'; // Import the SHARED CSS file

const RunningTrucksList = () => {
    const [trucks, setTrucks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadTrucks();
    }, []);

    const loadTrucks = () => {
        AdminService.getRunningFoodTrucks()
            .then(res => setTrucks(res.data || []))
            .catch(err => console.error("Error fetching trucks:", err))
            .finally(() => setIsLoading(false));
    };

    const handleAssignInspector = (vendorId) => {
        const inspectorId = prompt("Enter the User ID of the inspector to assign:");
        if (inspectorId) {
            AdminService.assignInspector(vendorId, inspectorId)
                .then(() => {
                    alert('Inspector assigned successfully!');
                    loadTrucks();
                })
                .catch(err => alert('Failed to assign inspector.'));
        }
    };

    if (isLoading) return <p className="loading-text">Loading running food trucks...</p>;

    return (
        <div className="list-container">
            <h2 className="list-title">Approved & Running Food Trucks</h2>
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Truck Name</th>
                            <th>Cuisine</th>
                            <th>Region</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {trucks.map(truck => (
                            <tr key={truck.id}>
                                <td>{truck.name}</td>
                                <td>{truck.cuisineSpecialties}</td>
                                <td>{truck.operatingRegion}</td>
                                <td>
                                    <button onClick={() => handleAssignInspector(truck.userId)} className="action-button">
                                        Assign Inspector
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default RunningTrucksList;