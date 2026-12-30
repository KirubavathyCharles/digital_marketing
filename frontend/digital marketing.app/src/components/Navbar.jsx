
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Megaphone,
  Users,
  FileText,
  BarChart3,
  LogOut
} from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="nav-logo">
        <Megaphone size={25} />
        <h2>MarketPro</h2>
      </div>

      <div className="nav-links">

        <NavLink to="/dashboard">
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/create-campaign">
          <Megaphone size={18} />
          Create Campaign
        </NavLink>

        <NavLink to="/campaign-list">
          Campaign List
        </NavLink>

        <NavLink to="/lead-entry">
          Lead Entry
        </NavLink>

        <NavLink to="/lead-management">
          <Users size={18} />
          Lead Management
        </NavLink>

        <NavLink to="/content-management">
          <FileText size={18} />
          Content
        </NavLink>

        <NavLink to="/campaign-analytics">
          <BarChart3 size={18} />
          Analytics
        </NavLink>

        <NavLink to="/reports">
          Reports
        </NavLink>

        <NavLink to="/" className="logout-link">
          <LogOut size={18} />
          Logout
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;
