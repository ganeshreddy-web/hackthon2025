import React, { useState, useEffect } from "react";

function Admin() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("assignments")) || [];
    setAssignments(stored);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newAssignment = { title, desc };
    const updated = [...assignments, newAssignment];
    setAssignments(updated);
    localStorage.setItem("assignments", JSON.stringify(updated));
    setTitle("");
    setDesc("");
  };

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Assignment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          required
        />
        <button type="submit" className="btn">Create Assignment</button>
      </form>

      <h2>Assignments</h2>
      <ul>
        {assignments.map((a, index) => (
          <li key={index}>
            <strong>{a.title}</strong>: {a.desc}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Admin;
