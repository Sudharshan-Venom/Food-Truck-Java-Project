import React, { useState, useEffect } from 'react';
import * as SuperAdminService from '../../services/superAdminService';
import './AuditLogList.css'; // Import the new CSS file

const AuditLogList = () => {
    const [logsPage, setLogsPage] = useState({ content: [], totalPages: 0, number: 0 });
    const [currentPage, setCurrentPage] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        SuperAdminService.getAuditLogs(currentPage)
            .then(response => {
                setLogsPage(response.data);
            })
            .catch(err => console.error("Failed to fetch audit logs", err))
            .finally(() => setIsLoading(false));
    }, [currentPage]);

    if (isLoading) return <p className="loading-text">Loading audit trail...</p>;

    return (
        <div className="list-container">
            <h2 className="list-title">Audit Logs</h2>
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Timestamp</th>
                            <th>Actor</th>
                            <th>Action</th>
                            <th>Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logsPage.content.map(log => (
                            <tr key={log.id}>
                                <td>{new Date(log.timestamp).toLocaleString()}</td>
                                <td>{log.actor?.username || `User #${log.actor?.id}`}</td>
                                <td className="action-cell">{log.action}</td>
                                <td className="details-cell">{log.details}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* Pagination Controls */}
            <div className="pagination-controls">
                <button
                    onClick={() => setCurrentPage(p => p - 1)}
                    disabled={currentPage === 0}
                    className="pagination-button"
                >
                    Previous
                </button>
                <span className="page-info">
                    Page {logsPage.number + 1} of {logsPage.totalPages}
                </span>
                <button
                    onClick={() => setCurrentPage(p => p + 1)}
                    disabled={currentPage >= logsPage.totalPages - 1}
                    className="pagination-button"
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default AuditLogList;