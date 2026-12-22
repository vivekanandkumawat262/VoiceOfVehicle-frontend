
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

type UserRole = "Admin" | "Manager" | "Caller";

interface Role {
  id: number;
  name: UserRole;
}

interface BackendUser {
  id: number;
  full_name: string;
  email: string;
  role_id: number;
  is_active: boolean;
}

interface AppUser {
  id: number;
  fullName: string;
  email: string;
  role: UserRole;
  status: "Active" | "Inactive";
  roleId: number;
}

function Users() {
  const [data, setData] = useState<AppUser[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "Caller" as UserRole,
  });

  // Load users and roles from FastAPI
  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const [usersResponse, rolesResponse] = await Promise.all([
        apiRequest("/api/users/"),
        apiRequest("/api/users/roles"),
      ]);

      setRoles(rolesResponse);

      const mappedUsers: AppUser[] = usersResponse.map(
        (user: BackendUser) => {
          const userRole = rolesResponse.find(
            (role: Role) => role.id === user.role_id
          );

          return {
            id: user.id,
            fullName: user.full_name,
            email: user.email,
            role: userRole?.name ?? "Caller",
            roleId: user.role_id,
            status: user.is_active ? "Active" : "Inactive",
          };
        }
      );

      setData(mappedUsers);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load users"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  // Create user in PostgreSQL through FastAPI
  const addUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setError("");

      const selectedRole = roles.find(
        role => role.name === form.role
      );

      if (!selectedRole) {
        throw new Error("Selected role was not found");
      }

      await apiRequest("/api/users/", {
        method: "POST",
        body: JSON.stringify({
          full_name: form.fullName,
          email: form.email,
          password: form.password,
          role_id: selectedRole.id,
        }),
      });

      setForm({
        fullName: "",
        email: "",
        password: "",
        role: "Caller",
      });

      setShowForm(false);

      // Reload the actual database records
      await loadData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not create user"
      );
    }
  };

  // Activate or deactivate user in PostgreSQL
  const toggleStatus = async (user: AppUser) => {
    try {
      setError("");

      await apiRequest(`/api/users/${user.id}`, {
        method: "PUT",
        body: JSON.stringify({
          full_name: user.fullName,
          email: user.email,
          role_id: user.roleId,
          is_active: user.status !== "Active",
        }),
      });

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not update user"
      );
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>User Management</h1>
          <p>Manage Admin, Manager and Caller accounts.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setShowForm(true)}
        >
          + Add User
        </button>
      </div>

      {error && (
        <p className="error-message">{error}</p>
      )}

      {showForm && (
        <div className="form-card">
          <h2>Create User</h2>

          <form onSubmit={addUser} className="form-grid">
            <div>
              <label>Full Name</label>
              <input
                required
                value={form.fullName}
                onChange={e =>
                  setForm({ ...form, fullName: e.target.value })
                }
              />
            </div>

            <div>
              <label>Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={e =>
                  setForm({ ...form, email: e.target.value })
                }
              />
            </div>

            <div>
              <label>Password</label>
              <input
                required
                type="password"
                minLength={12}
                value={form.password}
                onChange={e =>
                  setForm({ ...form, password: e.target.value })
                }
              />
            </div>

            <div>
              <label>Role</label>
              <select
                value={form.role}
                onChange={e =>
                  setForm({
                    ...form,
                    role: e.target.value as UserRole,
                  })
                }
              >
                {roles.map(role => (
                  <option key={role.id} value={role.name}>
                    {role.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-actions">
              <button className="primary-btn" type="submit">
                Save User
              </button>

              <button
                type="button"
                className="secondary-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-card">
        <div className="table-header">
          <h2>Employee Accounts</h2>
        </div>

        <div className="table-container">
          {loading ? (
            <p>Loading users...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Employee ID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {data.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.fullName}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>
                      <span
                        className={
                          user.status === "Active"
                            ? "status completed"
                            : "status pending"
                        }
                      >
                        {user.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="secondary-btn small-btn"
                        onClick={() => toggleStatus(user)}
                      >
                        {user.status === "Active"
                          ? "Deactivate"
                          : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}

                {data.length === 0 && (
                  <tr>
                    <td colSpan={6}>No users found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default Users;
