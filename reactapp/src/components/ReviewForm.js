import React, { useEffect, useState } from "react";
// CORRECTED IMPORT FILENAME
import { saveReview, getReviewById } from "../services/reviewerService";
import { useNavigate, useParams } from "react-router-dom";

const ReviewForm = () => {
    const [review, setReview] = useState({
        applicationId: "",
        reviewerId: "",
        status: "",
        comments: "",
        reviewedAt: ""
    });

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            getReviewById(id).then((response) => {
                if(response && response.data) {
                    setReview(response.data)
                }
            });
        }
    }, [id]);

    const handleChange = (e) => {
        setReview({ ...review, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        saveReview(review).then(() => navigate("/reviews"));
    };

    return (
        <div>
            <h2>{id ? "Edit Review" : "Add Review"}</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Application ID:</label>
                    <input
                        type="number"
                        name="applicationId"
                        value={review.applicationId}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Reviewer ID:</label>
                    <input
                        type="number"
                        name="reviewerId"
                        value={review.reviewerId}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Status:</label>
                    <select
                        name="status"
                        value={review.status}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select</option>
                        <option value="APPROVED">APPROVED</option>
                        <option value="REJECTED">REJECTED</option>
                        <option value="ESCALATED">ESCALATED</option>
                    </select>
                </div>

                <div>
                    <label>Comments:</label>
                    <textarea
                        name="comments"
                        value={review.comments}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Reviewed At:</label>
                    <input
                        type="datetime-local"
                        name="reviewedAt"
                        value={review.reviewedAt}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit">Save Review</button>
            </form>
        </div>
    );
};

export default ReviewForm;