import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaList,
  FaBell,
  FaCogs,
  FaBars,
  FaMoon,
  FaSun,
  FaToggleOn
} from "react-icons/fa";
import "./SideBar.css";

const navItems = [
  { name: "Dashboard", to: "/", icon: <FaTachometerAlt /> },
  { name: "Logs", to: "/logs", icon: <FaList /> },
  { name: "Notifications", to: "/notifications", icon: <FaBell /> },
  { name: "System Setup", to: "/system-setup", icon: <FaCogs /> }
];

const SideBar = ({ theme, setTheme }) => {
  const [open, setOpen] = useState(true);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <aside className={`sidebar ${open ? "open" : "closed"}`}>
      <div className="sidebar-top">
        <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Toggle sidebar">
          <FaBars />
        </button>
        {open && <h2 className="brand">My System</h2>}
      </div>

      <nav className="nav-list">
        {navItems.map((it) => (
          <NavLink
            key={it.name}
            to={it.to}
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            end={it.to === "/"}
          >
            <div className="icon">{it.icon}</div>
            {open && <div className="label">{it.name}</div>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="theme-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === "dark" ? <FaSun /> : <FaMoon />}
          {open && <span className="label">Theme</span>}
        </button>

        <div className="toggle-info">
          <FaToggleOn />
          {open && <span className="label"> v1.0</span>}
        </div>
      </div>
    </aside>
  );
};

export default SideBar;



