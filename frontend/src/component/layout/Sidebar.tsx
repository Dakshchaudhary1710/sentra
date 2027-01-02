import { NavLink } from "react-router-dom";
import "./Sidebar.css";

interface MenuItem {
  name: string;
  path: string;
}

const menuItem: MenuItem[] = [
  { name: "Overview", path: "/" },
  { name: "Monitors", path: "/monitors" },
  { name: "Incidents", path: "/incidents" },
  { name: "Analytics", path: "/analytics" },
  { name: "Status Pages", path: "/status-pages" },
  { name: "Settings", path: "/settings" },
];

export default function Sidebar() {
  return (
    <div className="sidebar">
  <div className="sidebar-title">
  <img
    src="/sentra-icon.svg"
    alt="Sentra"
    className="sidebar-logo"
  />
  <span>Sentra</span>
</div>

      <div className="sidebar-section">
        <p className="sidebar-heading">WORKSPACE</p>

        <div className="sidebar-menu">
          {menuItem.map((item) => (
           <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-item ${isActive ? "active" : ""}`
              }
            >
            {item.name}
          </NavLink>
          ))}
        </div>
          <div className="account">
  <div className="account-avatar">DC</div>

  <div className="account-info">
    <p className="account-name">Daksh Chaudhary</p>
    <p className="account-email">daksh@example.com</p>
  </div>

  <button className="account-menu">
    ⋯
  </button>
</div>
      </div>
    </div>
  );
}