import React from "react";

function Navbar({ setPage }) {
  return (
    <nav className="navbar">
      <div className="nav-buttons">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("admin")}>Admin</button>
        <button onClick={() => setPage("student")}>Student</button>
        <button onClick={() => setPage("login")}>Login</button>
        <button onClick={() => setPage("register")}>Register</button>
      </div>
    </nav>
  );
}

export default Navbar;
