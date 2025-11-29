import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="header">
            <h1>Student Collaboration App</h1>
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/dashboard">Dashboard</a></li>
                    <li><a href="/projects">Projects</a></li>
                    <li><a href="/reviews">Reviews</a></li>
                    <li><a href="/teacher">Teacher Panel</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;