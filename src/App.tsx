
import { useState } from "react";
import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Vehicles from "./pages/Vehicles";
import ServiceJobs from "./pages/ServiceJobs";
import Followups from "./pages/Followups";
import CallHistory from "./pages/CallHistory";
import Assignments from "./pages/Assignments";
import Reports from "./pages/Reports";
import Users from "./pages/Users";

import type { AppUser } from "./types";

function App() {
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogin = (user: AppUser) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  const role = currentUser.role;

  return (
    <div className="app-container">

      <Sidebar
        role={role}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-content">

        <Navbar
          user={currentUser}
          onMenuClick={() => setSidebarOpen(true)}
          onLogout={handleLogout}
        />

        <main className="page-content">

          <Routes>

            <Route path="/" element={<Dashboard />} />

            <Route
              path="/customers"
              element={
                role !== "Caller"
                  ? <Customers />
                  : <Navigate to="/" replace />
              }
            />

            <Route
              path="/vehicles"
              element={
                role !== "Caller"
                  ? <Vehicles />
                  : <Navigate to="/" replace />
              }
            />

            <Route
              path="/service-jobs"
              element={
                role !== "Caller"
                  ? <ServiceJobs />
                  : <Navigate to="/" replace />
              }
            />

            <Route path="/followups" element={<Followups />} />

            <Route path="/call-history" element={<CallHistory />} />

            <Route
              path="/assignments"
              element={
                role !== "Caller"
                  ? <Assignments />
                  : <Navigate to="/" replace />
              }
            />

            <Route
              path="/reports"
              element={
                role !== "Caller"
                  ? <Reports />
                  : <Navigate to="/" replace />
              }
            />

            <Route
              path="/users"
              element={
                role === "Admin"
                  ? <Users />
                  : <Navigate to="/" replace />
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />

          </Routes>

        </main>

      </div>

    </div>
  );
}

export default App;
