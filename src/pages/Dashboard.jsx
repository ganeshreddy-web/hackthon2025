import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <h2>Welcome {user?.name || "Guest"} 🎓</h2>
      <p>This is your peer review and collaboration dashboard.</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
