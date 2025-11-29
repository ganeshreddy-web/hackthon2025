import React from 'react';
import TeacherDashboard from '../components/teacher/TeacherDashboard';
import MonitoringPanel from '../components/teacher/MonitoringPanel';

const TeacherPage: React.FC = () => {
    return (
        <div>
            <h1>Teacher Page</h1>
            <TeacherDashboard />
            <MonitoringPanel />
        </div>
    );
};

export default TeacherPage;