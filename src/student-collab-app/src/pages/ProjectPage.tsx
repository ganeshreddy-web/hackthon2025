import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProjectById } from '../api/projects';
import ProjectEditor from '../components/project/ProjectEditor';
import ReviewList from '../components/review/ReviewList';
import './ProjectPage.css';

const ProjectPage = () => {
    const { projectId } = useParams();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProject = async () => {
            try {
                const data = await getProjectById(projectId);
                setProject(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProject();
    }, [projectId]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="project-page">
            <h1>{project.title}</h1>
            <ProjectEditor project={project} />
            <ReviewList projectId={projectId} />
        </div>
    );
};

export default ProjectPage;