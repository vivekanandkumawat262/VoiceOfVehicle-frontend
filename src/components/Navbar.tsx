
import { Bell, Search, Menu, LogOut } from "lucide-react";
import type { AppUser } from "../types";

interface NavbarProps {
  user: AppUser;
  onMenuClick: () => void;
  onLogout: () => void;
}

const Navbar = ({ user, onMenuClick, onLogout }: NavbarProps) => {
  const userInitial = user.fullName?.trim().charAt(0).toUpperCase() || "U";

  return (
    <header className="navbar">
      {/* Left Section */}
      <div className="navbar-left">
        <button
          type="button"
          className="icon-button mobile-menu"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={22} />
        </button>

        <div className="navbar-title">
          <h3>Vehicle Service Follow-up</h3>
          <p>Manage customer service reminders</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="navbar-right">
        {/* Search */}
        <div className="search-box">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search VIN, customer..."
            aria-label="Search VIN or customer"
          />
        </div>

        {/* Notifications */}
        <button
          type="button"
          className="icon-button"
          title="Notifications"
          aria-label="Notifications"
        >
          <Bell size={21} />
        </button>

        {/* User Profile */}
        <div className="profile">
          <div className="avatar">
            {userInitial}
          </div>

          <div className="profile-info">
            <strong>{user.fullName}</strong>
            <small>{user.role}</small>
          </div>
        </div>

        {/* Logout */}
        <button
          type="button"
          className="icon-button logout-button"
          onClick={onLogout}
          title="Logout"
          aria-label="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
