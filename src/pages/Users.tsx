
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

type UserRole = "Admin" | "Manager" | "Caller";

interface Role {
  id: number;
  role_name: UserRole;
}

interface BackendUser {
  id: number;
  full_name: string;
  email: string;
  role_id: number;
  role: string;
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
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    roleId: "",
  });

  // LOAD USERS AND ROLES FROM BACKEND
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
        (user: BackendUser) => ({
          id: user.id,
          fullName: user.full_name,
          email: user.email,
          role: user.role as UserRole,
          roleId: user.role_id,
          status: user.is_active ? "Active" : "Inactive",
        })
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

  // HANDLE FORM INPUTS
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // CREATE USER IN POSTGRESQL
  const addUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      if (!form.roleId) {
        throw new Error("Please select a role");
      }

      await apiRequest("/api/users/", {
        method: "POST",
        body: JSON.stringify({
          full_name: form.fullName,
          email: form.email,
          password: form.password,
          role_id: Number(form.roleId),
        }),
      });

      setSuccess("User created successfully!");

      setForm({
        fullName: "",
        email: "",
        password: "",
        roleId: "",
      });

      setShowForm(false);

      await loadData();

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not create user"
      );
    } finally {
      setSaving(false);
    }
  };

  // ACTIVATE OR DEACTIVATE USER
  const toggleStatus = async (user: AppUser) => {
    try {
      setError("");
      setSuccess("");

      await apiRequest(`/api/users/${user.id}`, {
        method: "PUT",
        body: JSON.stringify({
          full_name: user.fullName,
          email: user.email,
          role_id: user.roleId,
          is_active: user.status !== "Active",
        }),
      });

      setSuccess("User status updated successfully!");

      await loadData();

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not update user"
      );
    }
  };


  // DELETE USER FROM POSTGRESQL
  const deleteUser = async (user: AppUser) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete ${user.fullName}?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await apiRequest(`/api/users/${user.id}`, {
        method: "DELETE",
      });

      setSuccess(`${user.fullName} deleted successfully!`);

      // Refresh users table
      await loadData();

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not delete user"
      );
    }
  };


  return (
    <div>
      {/* PAGE HEADER */}
      <div className="page-header">
        <div>
          <h1>User Management</h1>
          <p>Manage Admin, Manager and Caller accounts.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            setShowForm(!showForm);
            setError("");
            setSuccess("");
          }}
        >
          + Add User
        </button>
      </div>

      {/* SUCCESS MESSAGE */}
      {success && (
        <p className="success-message">{success}</p>
      )}

      {/* ERROR MESSAGE */}
      {error && (
        <p className="error-message">{error}</p>
      )}

      {/* CREATE USER FORM */}
      {showForm && (
        <div className="form-card">
          <h2>Create User</h2>

          <form onSubmit={addUser} className="form-grid">

            <div>
              <label>Full Name</label>
              <input
                name="fullName"
                required
                minLength={2}
                maxLength={150}
                value={form.fullName}
                onChange={handleChange}
                placeholder="Enter full name"
              />
            </div>

            <div>
              <label>Email</label>
              <input
                name="email"
                required
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email"
              />
            </div>

            <div>
              <label>Password</label>
              <input
                name="password"
                required
                type="password"
                minLength={12}
                value={form.password}
                onChange={handleChange}
                placeholder="Minimum 12 characters"
              />
            </div>

            {/* DYNAMIC ROLE DROPDOWN */}
            <div>
              <label>Role</label>

              <select
                name="roleId"
                value={form.roleId}
                onChange={handleChange}
                required
              >
                <option value="">Select Role</option>

                {roles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.role_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-actions">
              <button
                className="primary-btn"
                type="submit"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save User"}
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

      {/* USERS TABLE */}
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
                {data.map((user) => (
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
                    <div className="flex gap-2">

                      <button
                        className="secondary-btn small-btn"
                        onClick={() => toggleStatus(user)}
                      >
                        {user.status === "Active"
                          ? "Deactivate"
                          : "Activate"}
                      </button>

                      <button
                        type="button"
                        className="delete-btn small-btn"
                        onClick={() => deleteUser(user)}
                      >
                        Delete
                      </button>

                    </div>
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
