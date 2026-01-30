import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  Settings,
  LogOut
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import "../styles/login.css";

const Sidebar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");   // 🔐 remove JWT
    navigate("/");                 // 🔁 redirect
  };

  return (
    <aside className="sidebar">
      <h2 className="logo">MyCompany</h2>

      <nav>
        <NavLink
          to="/dashboard"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <LayoutDashboard /> Dashboard
        </NavLink>

        <NavLink
          to="/customers"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <Users /> Customers
        </NavLink>

        <NavLink
          to="/orders"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <ShoppingBag /> Orders
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <Settings /> Settings
        </NavLink>
      </nav>

      {/* 🔴 LOGOUT */}
      <button className="logout-btn" onClick={logout}>
        <LogOut size={18} /> Logout
      </button>
    </aside>
  );
};

export default Sidebar;
