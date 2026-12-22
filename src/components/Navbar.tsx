
import { Bell, Search, Menu, LogOut } from "lucide-react";
import type { AppUser } from "../types";

interface NavbarProps {
  user: AppUser;
  onMenuClick: () => void;
  onLogout: () => void;
}

function Navbar({ user, onMenuClick, onLogout }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="icon-button mobile-menu" onClick={onMenuClick}>
          <Menu size={22} />
        </button>

        <div>
          <h3>Vehicle Service Follow-up</h3>
          <p>Manage customer service reminders</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search VIN, customer..." />
        </div>

        <button className="icon-button" title="Notifications">
          <Bell size={21} />
        </button>

        <div className="profile">
          <div className="avatar">
            {user.fullName.charAt(0)}
          </div>

          <div className="profile-info">
            <strong>{user.fullName}</strong>
            <small>{user.role}</small>
          </div>
        </div>

        <button
          className="icon-button logout-button"
          onClick={onLogout}
          title="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
