import React, { useState, useEffect } from 'react';
import * as ReviewerService from '../../services/reviewerService';

const CompletedReviews = () => {
    const [page, setPage] = useState({ content: [], totalPages: 0, number: 0 });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        ReviewerService.getCompletedReviews()
            .then(res => setPage(res.data))
            .finally(() => setIsLoading(false));
    }, []);

    if (isLoading) return <p className="loading-text">Loading completed reviews...</p>;

    return (
        <div className="list-container">
             <h2 className="list-title">Completed Reviews</h2>
             <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>App ID</th>
                            <th>Truck Name</th>
                            <th>Final Status</th>
                            <th>Reviewed On</th>
                        </tr>
                    </thead>
                    <tbody>
                        {page.content.map(app => (
                            <tr key={app.id}>
                                <td>{app.id}</td>
                                <td>{app.vendorInfo.truckName}</td>
                                <td>{app.status}</td>
                                <td>{new Date(app.submittedAt).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CompletedReviews;