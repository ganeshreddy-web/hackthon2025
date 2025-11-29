import React from 'react';

interface ProjectCardProps {
    title: string;
    description: string;
    author: string;
    onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, author, onClick }) => {
    return (
        <div className="project-card" onClick={onClick}>
            <h3 className="project-title">{title}</h3>
            <p className="project-description">{description}</p>
            <p className="project-author">By: {author}</p>
        </div>
    );
};

export default ProjectCard;