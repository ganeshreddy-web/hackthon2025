import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from '../pages/Home';
import Dashboard from '../pages/Dashboard';
import ProjectPage from '../pages/ProjectPage';
import ReviewPage from '../pages/ReviewPage';
import TeacherPage from '../pages/TeacherPage';

const AppRouter: React.FC = () => {
    return (
        <Router>
            <Switch>
                <Route path="/" exact component={Home} />
                <Route path="/dashboard" component={Dashboard} />
                <Route path="/projects/:id" component={ProjectPage} />
                <Route path="/reviews" component={ReviewPage} />
                <Route path="/teacher" component={TeacherPage} />
            </Switch>
        </Router>
    );
};

export default AppRouter;