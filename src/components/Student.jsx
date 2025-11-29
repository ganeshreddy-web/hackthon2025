import React, { useState, useEffect } from "react";

function Student() {
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [title, setTitle] = useState("");
  const [work, setWork] = useState("");

  useEffect(() => {
    const storedAssignments = JSON.parse(localStorage.getItem("assignments")) || [];
    const storedSubmissions = JSON.parse(localStorage.getItem("submissions")) || [];
    setAssignments(storedAssignments);
    setSubmissions(storedSubmissions);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newSubmission = { title, work, feedback: [] };
    const updated = [...submissions, newSubmission];
    setSubmissions(updated);
    localStorage.setItem("submissions", JSON.stringify(updated));
    setTitle("");
    setWork("");
  };

  const addFeedback = (index, feedback) => {
    const updated = [...submissions];
    updated[index].feedback.push(feedback);
    setSubmissions(updated);
    localStorage.setItem("submissions", JSON.stringify(updated));
  };

  return (
    <div className="container">
      <h1>Student Dashboard</h1>
      <h2>Assignments</h2>
      <ul>
        {assignments.map((a, i) => (
          <li key={i}>
            <strong>{a.title}</strong> - {a.desc}
          </li>
        ))}
      </ul>

      <h2>Submit Your Work</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Assignment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Your Work"
          value={work}
          onChange={(e) => setWork(e.target.value)}
          required
        />
        <button type="submit" className="btn">Submit Work</button>
      </form>

      <h2>Peer Reviews</h2>
      <ul>
        {submissions.map((s, index) => (
          <li key={index}>
            <strong>{s.title}</strong>: {s.work}
            <br />
            <em>Feedback:</em> {s.feedback.join(", ") || "No feedback yet"}
            <br />
            <input
              type="text"
              placeholder="Write feedback"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addFeedback(index, e.target.value);
                  e.target.value = "";
                }
              }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Student;
