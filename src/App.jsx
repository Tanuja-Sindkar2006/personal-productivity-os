import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import { Outlet } from "react-router-dom";

export default function App() {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
}