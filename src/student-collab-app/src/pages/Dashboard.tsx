import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { ProjectList } from '../components/project/ProjectList';
import { ReviewList } from '../components/review/ReviewList';
import { FeedbackItem } from '../components/review/FeedbackItem';

const Dashboard: React.FC = () => {
    const { user } = useAuth();

    return (
        <div className="dashboard">
            <h1>Welcome, {user?.name}</h1>
            <section>
                <h2>Your Projects</h2>
                <ProjectList />
            </section>
            <section>
                <h2>Your Reviews</h2>
                <ReviewList />
            </section>
            <section>
                <h2>Feedback</h2>
                <FeedbackItem />
            </section>
        </div>
    );
};

export default Dashboard;