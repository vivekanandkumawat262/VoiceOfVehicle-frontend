
import { useEffect, useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";

import { apiRequest } from "../services/api";
import type { Customer } from "../types";

function Customers() {
  const [data, setData] = useState<Customer[]>([]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // GET CUSTOMERS
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest("/api/customers/");

      setData(response);
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load customers."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // SEARCH CUSTOMERS
  const filtered = data.filter(customer =>
    `${customer.name} ${customer.mobile}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // RESET FORM
  const resetForm = () => {
    setName("");
    setMobile("");
    setEditingId(null);
    setShowForm(false);
  };

  // ADD / UPDATE CUSTOMER
  const saveCustomer = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Enter customer name.");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      alert("Enter a valid 10-digit mobile number.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const customerData = {
        name: name.trim(),
        mobile: mobile.trim()
      };

      if (editingId !== null) {
        // UPDATE CUSTOMER
        await apiRequest(`/api/customers/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(customerData)
        });

        alert("Customer updated successfully.");
      } else {
        // ADD CUSTOMER
        await apiRequest("/api/customers/", {
          method: "POST",
          body: JSON.stringify(customerData)
        });

        alert("Customer added successfully.");
      }

      resetForm();

      await fetchCustomers();

    } catch (err) {
      console.error(err);

      alert(
        err instanceof Error
          ? err.message
          : "Unable to save customer."
      );
    } finally {
      setSaving(false);
    }
  };

  // EDIT CUSTOMER
  const editCustomer = (customer: Customer) => {
    setName(customer.name);
    setMobile(customer.mobile);
    setEditingId(customer.id);
    setShowForm(true);
  };

  // DELETE CUSTOMER
  const deleteCustomer = async (id: number) => {
    if (!window.confirm("Delete this customer?")) {
      return;
    }

    try {
      setError("");

      await apiRequest(`/api/customers/${id}`, {
        method: "DELETE"
      });

      alert("Customer deleted successfully.");

      await fetchCustomers();

    } catch (err) {
      console.error(err);

      alert(
        err instanceof Error
          ? err.message
          : "Unable to delete customer."
      );
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Customer Management</h1>
          <p>Manage customer details and mobile numbers.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={17} /> Add Customer
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {showForm && (
        <div className="form-card">
          <h2>
            {editingId !== null
              ? "Edit Customer"
              : "Add New Customer"}
          </h2>

          <form onSubmit={saveCustomer} className="form-grid">
            <div>
              <label>Customer Name</label>

              <input
                value={name}
                onChange={e => setName(e.target.value)}
                required
                placeholder="Enter customer name"
              />
            </div>

            <div>
              <label>Mobile Number</label>

              <input
                type="tel"
                value={mobile}
                onChange={e =>
                  setMobile(
                    e.target.value.replace(/\D/g, "").slice(0, 10)
                  )
                }
                maxLength={10}
                required
                placeholder="10 digit mobile"
              />
            </div>

            <div className="form-actions">
              <button
                className="primary-btn"
                type="submit"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Customer"}
              </button>

              <button
                type="button"
                className="secondary-btn"
                onClick={resetForm}
                disabled={saving}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-card">
        <div className="table-header">
          <h2>
            Customer List ({filtered.length})
          </h2>

          <input
            className="filter-input"
            placeholder="Search customer..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer Name</th>
                <th>Mobile Number</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4}>Loading customers...</td>
                </tr>
              ) : filtered.length > 0 ? (
                filtered.map(customer => (
                  <tr key={customer.id}>
                    <td>{customer.id}</td>
                    <td>{customer.name}</td>
                    <td>{customer.mobile}</td>

                    <td>
                      <button
                        className="action-btn edit"
                        onClick={() => editCustomer(customer)}
                        title="Edit"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="action-btn delete"
                        onClick={() => deleteCustomer(customer.id)}
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4}>No customers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Customers;
