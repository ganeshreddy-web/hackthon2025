import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getReviews, submitReview } from '../api/reviews';
import ReviewForm from '../components/review/ReviewForm';
import ReviewList from '../components/review/ReviewList';

const ReviewPage: React.FC = () => {
    const { projectId } = useParams<{ projectId: string }>();
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const fetchedReviews = await getReviews(projectId);
                setReviews(fetchedReviews);
            } catch (error) {
                console.error('Error fetching reviews:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchReviews();
    }, [projectId]);

    const handleReviewSubmit = async (reviewData) => {
        try {
            await submitReview(projectId, reviewData);
            setReviews((prevReviews) => [...prevReviews, reviewData]);
        } catch (error) {
            console.error('Error submitting review:', error);
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>Project Reviews</h1>
            <ReviewForm onSubmit={handleReviewSubmit} />
            <ReviewList reviews={reviews} />
        </div>
    );
};

export default ReviewPage;