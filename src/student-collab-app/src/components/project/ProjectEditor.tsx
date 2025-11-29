import React, { useState, useEffect } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { createProject, updateProject, getProjectById } from '../../api/projects';
import './ProjectEditor.css';

const ProjectEditor = () => {
    const { projectId } = useParams();
    const history = useHistory();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (projectId) {
            getProjectById(projectId).then(project => {
                setTitle(project.title);
                setDescription(project.description);
                setLoading(false);
            });
        } else {
            setLoading(false);
        }
    }, [projectId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const projectData = { title, description };

        if (projectId) {
            await updateProject(projectId, projectData);
        } else {
            await createProject(projectData);
        }

        history.push('/dashboard');
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="project-editor">
            <h2>{projectId ? 'Edit Project' : 'Create Project'}</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="title">Title</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">{projectId ? 'Update' : 'Create'} Project</button>
            </form>
        </div>
    );
};

export default ProjectEditor;