import React from 'react';
import { useEffect, useState } from 'react';
import { fetchProjects, fetchReviews } from '../../api/projects';
import { ProjectCard } from '../project/ProjectCard';
import { ReviewList } from '../review/ReviewList';

const TeacherDashboard: React.FC = () => {
    const [projects, setProjects] = useState([]);
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        const loadProjects = async () => {
            const projectData = await fetchProjects();
            setProjects(projectData);
        };

        const loadReviews = async () => {
            const reviewData = await fetchReviews();
            setReviews(reviewData);
        };

        loadProjects();
        loadReviews();
    }, []);

    return (
        <div className="teacher-dashboard">
            <h1>Teacher Dashboard</h1>
            <h2>Projects</h2>
            <div className="project-list">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
            <h2>Reviews</h2>
            <ReviewList reviews={reviews} />
        </div>
    );
};

export default TeacherDashboard;