
import { useEffect, useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";

import { apiRequest } from "../services/api";
import type { Vehicle, Customer } from "../types";

function Vehicles() {
  const [data, setData] = useState<Vehicle[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    customer_id: 0,
    vin: "",
    model: "",
    license_number: ""
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // =====================================
  // GET VEHICLES
  // =====================================
  const fetchVehicles = async () => {
    const response = await apiRequest("/api/vehicles/");
    setData(response);
  };

  // =====================================
  // GET CUSTOMERS
  // =====================================
  const fetchCustomers = async () => {
    const response = await apiRequest("/api/customers/");
    setCustomers(response);
  };

  // =====================================
  // LOAD BOTH DATASETS
  // =====================================
  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      await Promise.all([
        fetchVehicles(),
        fetchCustomers()
      ]);

    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load vehicle data."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // =====================================
  // SEARCH VEHICLES
  // =====================================
  const filtered = data.filter(vehicle =>
    `${vehicle.vin} ${vehicle.model} ${vehicle.license_number} ${vehicle.customer_name}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // =====================================
  // RESET FORM
  // =====================================
  const resetForm = () => {
    setForm({
      customer_id: 0,
      vin: "",
      model: "",
      license_number: ""
    });

    setEditingId(null);
    setShowForm(false);
  };

  // =====================================
  // ADD / UPDATE VEHICLE
  // =====================================
  const saveVehicle = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.customer_id) {
      alert("Please select a customer.");
      return;
    }

    if (!form.vin.trim()) {
      alert("Please enter VIN.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const vehicleData = {
        customer_id: form.customer_id,
        vin: form.vin.trim().toUpperCase(),
        model: form.model.trim(),
        license_number: form.license_number.trim()
      };

      if (editingId !== null) {
        // UPDATE VEHICLE
        await apiRequest(`/api/vehicles/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(vehicleData)
        });

        alert("Vehicle updated successfully.");

      } else {
        // ADD VEHICLE
        await apiRequest("/api/vehicles/", {
          method: "POST",
          body: JSON.stringify(vehicleData)
        });

        alert("Vehicle added successfully.");
      }

      resetForm();

      await fetchVehicles();

    } catch (err) {
      console.error(err);

      alert(
        err instanceof Error
          ? err.message
          : "Unable to save vehicle."
      );

    } finally {
      setSaving(false);
    }
  };

  // =====================================
  // EDIT VEHICLE
  // =====================================
  const editVehicle = (vehicle: Vehicle) => {
    setForm({
      customer_id: vehicle.customer_id,
      vin: vehicle.vin,
      model: vehicle.model || "",
      license_number: vehicle.license_number || ""
    });

    setEditingId(vehicle.id);
    setShowForm(true);
  };

  // =====================================
  // DELETE VEHICLE
  // =====================================
  const deleteVehicle = async (id: number) => {
    if (!window.confirm("Delete this vehicle?")) {
      return;
    }

    try {
      setError("");

      await apiRequest(`/api/vehicles/${id}`, {
        method: "DELETE"
      });

      alert("Vehicle deleted successfully.");

      await fetchVehicles();

    } catch (err) {
      console.error(err);

      alert(
        err instanceof Error
          ? err.message
          : "Unable to delete vehicle."
      );
    }
  };

  // =====================================
  // PAGE UI
  // =====================================
  return (
    <div>

      <div className="page-header">
        <div>
          <h1>Vehicle Management</h1>
          <p>Manage VIN, model and registration details.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={17} /> Add Vehicle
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
              ? "Edit Vehicle"
              : "Add Vehicle"}
          </h2>

          <form onSubmit={saveVehicle} className="form-grid">

            <div>
              <label>Customer</label>

              <select
                value={form.customer_id}
                onChange={e =>
                  setForm({
                    ...form,
                    customer_id: Number(e.target.value)
                  })
                }
                required
              >
                <option value={0} disabled>
                  Select Customer
                </option>

                {customers.map(customer => (
                  <option
                    key={customer.id}
                    value={customer.id}
                  >
                    {customer.name} - {customer.mobile}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>VIN</label>

              <input
                required
                value={form.vin}
                onChange={e =>
                  setForm({
                    ...form,
                    vin: e.target.value
                  })
                }
                placeholder="Enter VIN"
              />
            </div>

            <div>
              <label>Vehicle Model</label>

              <input
                required
                value={form.model}
                onChange={e =>
                  setForm({
                    ...form,
                    model: e.target.value
                  })
                }
                placeholder="Enter vehicle model"
              />
            </div>

            <div>
              <label>License Number</label>

              <input
                required
                value={form.license_number}
                onChange={e =>
                  setForm({
                    ...form,
                    license_number: e.target.value
                  })
                }
                placeholder="Enter license number"
              />
            </div>

            <div className="form-actions">

              <button
                className="primary-btn"
                type="submit"
                disabled={saving || customers.length === 0}
              >
                {saving ? "Saving..." : "Save Vehicle"}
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
            Vehicle List ({filtered.length})
          </h2>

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
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan={5}>
                    Loading vehicles...
                  </td>
                </tr>
              ) : filtered.length > 0 ? (

                filtered.map(vehicle => (
                  <tr key={vehicle.id}>

                    <td>{vehicle.vin}</td>

                    <td>{vehicle.customer_name}</td>

                    <td>{vehicle.model}</td>

                    <td>{vehicle.license_number}</td>

                    <td>
                      <button
                        className="action-btn edit"
                        onClick={() => editVehicle(vehicle)}
                        title="Edit Vehicle"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="action-btn delete"
                        onClick={() => deleteVehicle(vehicle.id)}
                        title="Delete Vehicle"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>

                  </tr>
                ))

              ) : (
                <tr>
                  <td colSpan={5}>
                    No vehicles found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>

        </div>
      </div>

    </div>
  );
}

export default Vehicles;
