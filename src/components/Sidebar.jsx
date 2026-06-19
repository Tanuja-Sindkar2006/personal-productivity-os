import { Link } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>⚡ Smart Life</h2>

      <Link className="nav-btn" to="/">🏠 Dashboard</Link>

      <Link className="nav-btn" to="/tasks">✅ Tasks</Link>

      <Link className="nav-btn" to="/habits">🔥 Habits</Link>

      <Link className="nav-btn" to="/expenses">💰 Expenses</Link>

      <Link className="nav-btn" to="/sync">🔄 Sync</Link>
    </div>
  );
}