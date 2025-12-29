import { NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";
import "./Navigation.css";

export default function Navigation() {
  const getModeClass = ({ isActive }) =>
    isActive ? "nav-mode nav-mode--active" : "nav-mode";

  const getCoreClass = ({ isActive }) =>
    isActive ? "system-core active" : "system-core";

  return (
    <nav className="system-navigation">
      {/* System Core - Home Control */}
      <NavLink
        to="/"
        className={getCoreClass}
        data-cursor="action"
        aria-label="Return to home"
      >
        <div className="core-indicator"></div>
      </NavLink>

      {/* Navigation Modes */}
      <div className="nav-modes">
        <NavLink to="/work" className={getModeClass} data-cursor="exploration">
          Work
        </NavLink>
        <NavLink to="/about" className={getModeClass} data-cursor="exploration">
          About
        </NavLink>
        <NavLink to="/contact" className={getModeClass} data-cursor="exploration">
          Contact
        </NavLink>
      </div>

      {/* System Controls */}
      <div className="system-controls">
        <ThemeToggle />
      </div>
    </nav>
  );
}
