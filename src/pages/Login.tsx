
import { useState, type FormEvent } from "react";
import { Car, Lock, Mail } from "lucide-react";
import type { AppUser, UserRole } from "../types";
import { apiRequest } from "../services/api";

interface LoginProps {
  onLogin: (user: AppUser) => void;
}

interface LoginResponse {
  message: string;
  access_token: string;
  token_type: string;
  user: {
    id: number;
    full_name: string;
    email: string;
    role: string;
  };
}

function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    if (!email.trim() || !password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      // Call FastAPI login API
      const response = await apiRequest<LoginResponse>(
        "/api/auth/login",
        {
          method: "POST",
          body: JSON.stringify({
            email: email.trim(),
            password: password
          })
        }
      );

      // Store JWT token
      localStorage.setItem(
        "access_token",
        response.access_token
      );

      // Convert backend response into frontend AppUser
      const loggedInUser: AppUser = {
        id: response.user.id,
        fullName: response.user.full_name,
        email: response.user.email,
        role: response.user.role as UserRole,
        status: "Active"
      };

      // Send logged-in user to parent App component
      onLogin(loggedInUser);

    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Login failed. Please try again.";

      setError(message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">
          <Car size={35} />
          <h2>VehicleCare</h2>
        </div>

        <h1>Welcome Back!</h1>

        <p>
          Login to your service management account.
        </p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>

          <div className="login-input">
            <Mail size={18} />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              required
              disabled={loading}
            />
          </div>

          <label>Password</label>

          <div className="login-input">
            <Lock size={18} />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
              disabled={loading}
            />
          </div>

          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          <button
            className="login-btn"
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login to Dashboard"}
          </button>

        </form>

        <small className="demo-note">
          Login using your registered account.
        </small>

      </div>
    </div>
  );
}

export default Login;
