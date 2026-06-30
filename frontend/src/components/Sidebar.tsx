import { BarChart3, ClipboardList, Gauge, History, ScanLine, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Command", icon: Gauge },
  { to: "/inspect", label: "Inspect", icon: ScanLine },
  { to: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { to: "/history", label: "History", icon: History },
  { to: "/models", label: "Models", icon: ClipboardList },
  { to: "/settings", label: "Settings", icon: Settings }
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">PV</span>
        <div>
          <strong>PipeVision AI</strong>
          <small>CCTV inspection</small>
        </div>
      </div>
      <nav>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
