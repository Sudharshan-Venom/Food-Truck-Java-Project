import React, { useEffect, useState } from "react";
// CORRECTED IMPORT FILENAME
import { getReviews, deleteReview } from "../services/reviewerService";
import { Link } from "react-router-dom";

const ReviewList = () => {
    const [reviews, setReviews] = useState([]);

    const loadReviews = () => {
        getReviews()
            .then((response) => {
                if (response && response.data) {
                    setReviews(response.data);
                }
            })
            .catch(error => console.error("Error fetching reviews:", error));
    };

    useEffect(() => {
        loadReviews();
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this review?")) {
            deleteReview(id).then(() => loadReviews());
        }
    };

    return (
        <div>
            <h2>Reviews</h2>
            <Link to="/reviews/add">Add Review</Link>
            <table border="1" cellPadding="5">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Application ID</th>
                        <th>Reviewer ID</th>
                        <th>Status</th>
                        <th>Comments</th>
                        <th>Reviewed At</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {reviews.map((r) => (
                        <tr key={r.id}>
                            <td>{r.id}</td>
                            <td>{r.applicationId}</td>
                            <td>{r.reviewerId}</td>
                            <td>{r.status}</td>
                            <td>{r.comments}</td>
                            <td>{r.reviewedAt}</td>
                            <td>
                                <Link to={`/reviews/edit/${r.id}`}>Edit</Link> |{" "}
                                <button onClick={() => handleDelete(r.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ReviewList;