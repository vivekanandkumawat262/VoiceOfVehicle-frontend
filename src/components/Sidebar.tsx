
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Car,
  Wrench,
  PhoneCall,
  History,
  UserPlus,
  ChartNoAxesCombined,
  Settings,
  X
} from "lucide-react";

interface SidebarProps {
  role: string;
  open: boolean;
  onClose: () => void;
}

function Sidebar({ role, open, onClose }: SidebarProps) {
  const allItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Customers", path: "/customers", icon: Users },
    { name: "Vehicles", path: "/vehicles", icon: Car },
    { name: "Service Jobs", path: "/service-jobs", icon: Wrench },
    { name: "Follow-ups", path: "/followups", icon: PhoneCall },
    { name: "Call History", path: "/call-history", icon: History },
    { name: "Assignments", path: "/assignments", icon: UserPlus },
    { name: "Reports", path: "/reports", icon: ChartNoAxesCombined },
    { name: "Users", path: "/users", icon: Settings }
  ];

  const items = allItems.filter(item => {
    if (role === "Caller") {
      return [
        "/",
        "/followups",
        "/call-history"
      ].includes(item.path);
    }

    if (role === "Manager") {
      return item.path !== "/users";
    }

    return true;
  });

  return (
    <>
      {open && (
        <div className="sidebar-overlay" onClick={onClose} />
      )}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="logo">
          <Car size={29} />
          <h2>VehicleCare</h2>
          <button className="close-sidebar" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav>
          {items.map(item => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={onClose}
                className={({ isActive }) =>
                  isActive ? "menu-link active" : "menu-link"
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <p>Vehicle Service System</p>
          <small>Version 1.0</small>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
