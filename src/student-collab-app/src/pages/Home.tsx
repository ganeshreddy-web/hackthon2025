import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
    return (
        <div className="home-container">
            <header className="home-header">
                <h1>Welcome to the Student Collaboration App</h1>
                <p>Collaborate on projects, review each other's work, and provide constructive feedback.</p>
            </header>
            <main className="home-main">
                <section className="home-features">
                    <h2>Features</h2>
                    <ul>
                        <li>Collaborate on projects with your peers</li>
                        <li>Review and provide feedback on each other's work</li>
                        <li>Peer evaluation tools</li>
                        <li>Teacher monitoring and oversight</li>
                    </ul>
                </section>
                <section className="home-navigation">
                    <h2>Get Started</h2>
                    <Link to="/projects" className="home-link">View Projects</Link>
                    <Link to="/dashboard" className="home-link">Go to Dashboard</Link>
                </section>
            </main>
            <footer className="home-footer">
                <p>&copy; {new Date().getFullYear()} Student Collaboration App</p>
            </footer>
        </div>
    );
};

export default Home;