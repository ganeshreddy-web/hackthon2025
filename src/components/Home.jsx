import React from "react";

function Home({ setPage }) {
  return (
    <div className="container">
      <h1>Welcome to Peer Review & Collaboration Platform</h1>
      <p>Select your role:</p>
      <div>
        <button onClick={() => setPage("admin")} className="btn">
          👩‍🏫 Admin (Teacher)
        </button>
        <button onClick={() => setPage("student")} className="btn">
          👨‍🎓 User (Student)
          
        </button>
      </div>
    </div>
  );
}

export default Home;
