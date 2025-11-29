import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Components
import Home from "./components/Home";
import Admin from "./components/Admin";
import Student from "./components/Student";
import Navbar from "./components/Navbar";

// Pages
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Router>
      <div className="app">
        {/* Optional secondary nav */}
        <nav className="navbar">
          <h2>PEER REVIEW PLATFORM</h2>
          <div style={{ display: "flex", gap: "1rem" }}>
            <Link to="/">Home</Link>
             <Link to="/dashboard">Dashboard</Link>
             <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
            <Link to="/admin">Admin</Link>
            <Link to="/student">Student</Link>
            
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          {/* Original Components */}
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/student" element={<Student />} />

          {/* Pages */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
