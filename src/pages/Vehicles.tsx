
import { useState } from "react";
import { vehicles as initialVehicles, customers } from "../data/mockData";
import type { Vehicle } from "../types";

function Vehicles() {
  const [data, setData] = useState<Vehicle[]>(initialVehicles);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    customerId: 1,
    vin: "",
    model: "",
    licenseNumber: ""
  });

  const filtered = data.filter(vehicle =>
    `${vehicle.vin} ${vehicle.model} ${vehicle.licenseNumber}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const saveVehicle = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setData(old => [
      ...old,
      { ...form, id: Date.now() }
    ]);

    setForm({
      customerId: 1,
      vin: "",
      model: "",
      licenseNumber: ""
    });

    setShowForm(false);
  };

  const deleteVehicle = (id: number) => {
    if (window.confirm("Delete vehicle?")) {
      setData(old => old.filter(v => v.id !== id));
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Vehicle Management</h1>
          <p>Manage VIN, model and registration details.</p>
        </div>

        <button className="primary-btn" onClick={() => setShowForm(true)}>
          + Add Vehicle
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>Add Vehicle</h2>

          <form onSubmit={saveVehicle} className="form-grid">
            <div>
              <label>Customer</label>
              <select
                value={form.customerId}
                onChange={e => setForm({
                  ...form,
                  customerId: Number(e.target.value)
                })}
              >
                {customers.map(customer => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>VIN</label>
              <input
                required
                value={form.vin}
                onChange={e => setForm({ ...form, vin: e.target.value })}
              />
            </div>

            <div>
              <label>Vehicle Model</label>
              <input
                required
                value={form.model}
                onChange={e => setForm({ ...form, model: e.target.value })}
              />
            </div>

            <div>
              <label>License Number</label>
              <input
                required
                value={form.licenseNumber}
                onChange={e => setForm({
                  ...form,
                  licenseNumber: e.target.value
                })}
              />
            </div>

            <div className="form-actions">
              <button className="primary-btn">Save Vehicle</button>
              <button type="button" className="secondary-btn" onClick={() => setShowForm(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-card">
        <div className="table-header">
          <h2>Vehicle List</h2>
          <input
            className="filter-input"
            placeholder="Search VIN or model..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>VIN</th>
                <th>Customer</th>
                <th>Model</th>
                <th>License Number</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map(vehicle => (
                <tr key={vehicle.id}>
                  <td>{vehicle.vin}</td>
                  <td>
                    {customers.find(c => c.id === vehicle.customerId)?.name}
                  </td>
                  <td>{vehicle.model}</td>
                  <td>{vehicle.licenseNumber}</td>
                  <td>
                    <button
                      className="action-btn delete"
                      onClick={() => deleteVehicle(vehicle.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Vehicles;
