import React from 'react';
import { Review } from '../../types';
import FeedbackItem from './FeedbackItem';

interface ReviewListProps {
  reviews: Review[];
}

const ReviewList: React.FC<ReviewListProps> = ({ reviews }) => {
  return (
    <div className="review-list">
      {reviews.length === 0 ? (
        <p>No reviews available.</p>
      ) : (
        reviews.map((review) => (
          <FeedbackItem key={review.id} review={review} />
        ))
      )}
    </div>
  );
};

export default ReviewList;