import React, { useEffect, useState } from 'react';
import { fetchProjects } from '../../api/projects';
import ProjectCard from './ProjectCard';

const ProjectList: React.FC = () => {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const data = await fetchProjects();
                setProjects(data);
            } catch (err) {
                setError('Failed to load projects');
            } finally {
                setLoading(false);
            }
        };

        loadProjects();
    }, []);

    if (loading) {
        return <div>Loading projects...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="project-list">
            {projects.length === 0 ? (
                <div>No projects available</div>
            ) : (
                projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))
            )}
        </div>
    );
};

export default ProjectList;