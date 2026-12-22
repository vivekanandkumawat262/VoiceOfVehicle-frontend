
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { customers as initialCustomers } from "../data/mockData";
import type { Customer } from "../types";

function Customers() {
  const [data, setData] = useState<Customer[]>(initialCustomers);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  const filtered = data.filter(customer =>
    `${customer.name} ${customer.mobile}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const saveCustomer = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(mobile)) {
      alert("Enter a valid 10-digit mobile number.");
      return;
    }

    if (editingId !== null) {
      setData(old =>
        old.map(item =>
          item.id === editingId
            ? { ...item, name, mobile }
            : item
        )
      );
    } else {
      setData(old => [
        ...old,
        { id: Date.now(), name, mobile }
      ]);
    }

    resetForm();
  };

  const resetForm = () => {
    setName("");
    setMobile("");
    setEditingId(null);
    setShowForm(false);
  };

  const editCustomer = (customer: Customer) => {
    setName(customer.name);
    setMobile(customer.mobile);
    setEditingId(customer.id);
    setShowForm(true);
  };

  const deleteCustomer = (id: number) => {
    if (window.confirm("Delete this customer?")) {
      setData(old => old.filter(item => item.id !== id));
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Customer Management</h1>
          <p>Manage customer details and mobile numbers.</p>
        </div>

        <button className="primary-btn" onClick={() => setShowForm(true)}>
          <Plus size={17} /> Add Customer
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>{editingId ? "Edit Customer" : "Add New Customer"}</h2>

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
                value={mobile}
                onChange={e => setMobile(e.target.value)}
                maxLength={10}
                required
                placeholder="10 digit mobile"
              />
            </div>

            <div className="form-actions">
              <button className="primary-btn" type="submit">
                Save Customer
              </button>
              <button type="button" className="secondary-btn" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-card">
        <div className="table-header">
          <h2>Customer List ({filtered.length})</h2>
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
              {filtered.map(customer => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td>{customer.name}</td>
                  <td>{customer.mobile}</td>
                  <td>
                    <button className="action-btn edit" onClick={() => editCustomer(customer)}>
                      <Pencil size={16} />
                    </button>
                    <button className="action-btn delete" onClick={() => deleteCustomer(customer.id)}>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr><td colSpan={4}>No customers found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Customers;
