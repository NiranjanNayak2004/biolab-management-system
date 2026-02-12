import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Lab Admin</h2>

      <Link to="/">Dashboard</Link>
      <Link to="/add-patient">Add Patient</Link>
    </div>
  );
}
