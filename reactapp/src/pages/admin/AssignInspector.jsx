import React, { useState, useEffect } from 'react';
import * as AdminService from '../../services/adminService';
import './Admin.css';

const AssignInspector = () => {
    const [trucks, setTrucks] = useState([]);
    const [inspectors, setInspectors] = useState([]);

    const loadData = () => {
        // CORRECTED: Call the function for running trucks
        AdminService.getRunningFoodTrucks().then(res => setTrucks(res.data || []));
        AdminService.getAvailableInspectors().then(res => setInspectors(res.data || []));
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleAssign = (vendorId, inspectorId) => {
        AdminService.assignInspector(vendorId, inspectorId).then(() => {
            loadData(); // Refresh the list
        });
    };

    return (
        <div className="admin-list-container">
            <h2 className="admin-list-title">Approved & Running Food Trucks</h2>
            <div className="table-wrapper">
                <table className="data-table modern">
                    <thead>
                        <tr>
                            <th>Truck Name</th>
                            <th>Vendor</th>
                            <th>Assign Inspector</th>
                            <th>Last Inspection</th>
                        </tr>
                    </thead>
                    <tbody>
                        {trucks.map(truck => (
                            <tr key={truck.applicationId}>
                                <td>{truck.truckName}</td>
                                <td>{truck.vendorUsername}</td>
                                <td>
                                    <select 
                                        className="assign-select"
                                        onChange={(e) => handleAssign(truck.vendorId, e.target.value)}
                                        value={truck.assignedInspector || ""}
                                    >
                                        <option value="" disabled>Select Inspector</option>
                                        {inspectors.map(i => <option key={i.id} value={i.id}>{i.username}</option>)}
                                    </select>
                                </td>
                                <td>
                                    {truck.lastInspectionDate ? 
                                        `${truck.lastInspectionDate} (${truck.lastInspectionStatus})` : 'None'}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AssignInspector;