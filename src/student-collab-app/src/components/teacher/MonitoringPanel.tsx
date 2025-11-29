import React, { useEffect, useState } from 'react';
import { fetchProjectProgress } from '../../api/projects';
import { ProjectProgress } from '../../types';

const MonitoringPanel: React.FC = () => {
    const [progressData, setProgressData] = useState<ProjectProgress[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadProgressData = async () => {
            try {
                const data = await fetchProjectProgress();
                setProgressData(data);
            } catch (err) {
                setError('Failed to load progress data');
            } finally {
                setLoading(false);
            }
        };

        loadProgressData();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Monitoring Panel</h2>
            <ul>
                {progressData.map((project) => (
                    <li key={project.id}>
                        <h3>{project.title}</h3>
                        <p>Progress: {project.progress}%</p>
                        <p>Last Updated: {project.lastUpdated}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default MonitoringPanel;