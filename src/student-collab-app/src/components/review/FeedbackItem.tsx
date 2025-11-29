import React from 'react';

interface FeedbackItemProps {
    feedback: {
        id: string;
        reviewer: string;
        comment: string;
        rating: number;
        createdAt: string;
    };
}

const FeedbackItem: React.FC<FeedbackItemProps> = ({ feedback }) => {
    return (
        <div className="feedback-item">
            <h4>{feedback.reviewer}</h4>
            <p>{feedback.comment}</p>
            <span>Rating: {feedback.rating}</span>
            <small>{new Date(feedback.createdAt).toLocaleDateString()}</small>
        </div>
    );
};

export default FeedbackItem;