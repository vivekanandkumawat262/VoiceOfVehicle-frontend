
import { useState } from "react";
import { Car, Lock, Mail } from "lucide-react";
import type { AppUser, UserRole } from "../types";

interface LoginProps {
  onLogin: (user: AppUser) => void;
}

const demoUsers: Record<UserRole, AppUser> = {
  Admin: {
    id: 1,
    fullName: "Admin User",
    email: "admin@vehicleacare.com",
    role: "Admin",
    status: "Active"
  },
  Manager: {
    id: 2,
    fullName: "Rahul Sharma",
    email: "rahul@vehiclecare.com",
    role: "Manager",
    status: "Active"
  },
  Caller: {
    id: 3,
    fullName: "Amit Kumar",
    email: "amit@vehiclecare.com",
    role: "Caller",
    status: "Active"
  }
};

function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState("admin@vehiclecare.com");
  const [password, setPassword] = useState("123456");
  const [role, setRole] = useState<UserRole>("Admin");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    const selectedUser = demoUsers[role];

    if (email !== selectedUser.email || password !== "123456") {
      setError("Invalid demo login details.");
      return;
    }

    setError("");
    onLogin(selectedUser);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <Car size={35} />
          <h2>VehicleCare</h2>
        </div>

        <h1>Welcome Back!</h1>
        <p>Login to your service management account.</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>

          <div className="login-input">
            <Mail size={18} />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter email"
              required
            />
          </div>

          <label>Password</label>

          <div className="login-input">
            <Lock size={18} />
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          <label>Select Role</label>

          <select
            value={role}
            onChange={e => {
              const selectedRole = e.target.value as UserRole;
              setRole(selectedRole);
              setEmail(demoUsers[selectedRole].email);
            }}
          >
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="Caller">Caller</option>
          </select>

          {error && <p className="error-message">{error}</p>}

          <button className="login-btn" type="submit">
            Login to Dashboard
          </button>
        </form>

        <small className="demo-note">
          Demo password: 123456
        </small>
      </div>
    </div>
  );
}

export default Login;
