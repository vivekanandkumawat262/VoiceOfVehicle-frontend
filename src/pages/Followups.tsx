
import { useState } from "react";
import {
  followupCases as initialCases,
  serviceJobs,
  vehicles,
  customers,
  users,
  callAttempts as initialCalls,
  remarkOptions
} from "../data/mockData";

import type { CallAttempt } from "../types";

function Followups() {
  const [cases] = useState(initialCases);
  const [calls, setCalls] = useState<CallAttempt[]>(initialCalls);
  const [showForm, setShowForm] = useState(false);
  const [selectedCase, setSelectedCase] = useState<number | null>(null);

  const [form, setForm] = useState({
    callDate: "2026-12-22",
    contacted: "Yes",
    remarkCategory: "CustomerBusy",
    remarkReason: "Call Back",
    additionalRemarks: "",
    followupDate: "2026-12-23"
  });

  const getDetails = (jobId: number) => {
    const job = serviceJobs.find(j => j.id === jobId);
    const vehicle = vehicles.find(v => v.id === job?.vehicleId);
    const customer = customers.find(c => c.id === vehicle?.customerId);

    return { job, vehicle, customer };
  };

  const openCallForm = (caseId: number) => {
    setSelectedCase(caseId);
    setForm({
      callDate: "2026-12-22",
      contacted: "Yes",
      remarkCategory: "CustomerBusy",
      remarkReason: "Call Back",
      additionalRemarks: "",
      followupDate: "2026-12-23"
    });
    setShowForm(true);
  };

  const saveCall = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (selectedCase === null) return;

    const previousCalls = calls.filter(
      call => call.followupCaseId === selectedCase
    );

    const newCall: CallAttempt = {
      id: Date.now(),
      followupCaseId: selectedCase,
      callNumber: previousCalls.length + 1,
      callDate: form.callDate,
      contacted: form.contacted as "Yes" | "No",
      remarkCategory: form.remarkCategory,
      remarkReason: form.remarkReason,
      additionalRemarks: form.additionalRemarks,
      followupDate: form.followupDate,
      employeeId: 3
    };

    setCalls(old => [...old, newCall]);
    setShowForm(false);
    setSelectedCase(null);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Follow-up Management</h1>
          <p>Contact customers and record service follow-ups.</p>
        </div>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>Record Customer Call</h2>

          <form onSubmit={saveCall} className="form-grid">

            <div>
              <label>Call Date</label>
              <input
                type="date"
                value={form.callDate}
                onChange={e => setForm({
                  ...form,
                  callDate: e.target.value
                })}
                required
              />
            </div>

            <div>
              <label>Contacted</label>
              <select
                value={form.contacted}
                onChange={e => setForm({
                  ...form,
                  contacted: e.target.value
                })}
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>

            <div>
              <label>Remark Category</label>
              <select
                value={form.remarkCategory}
                onChange={e => {
                  const category = e.target.value;

                  setForm({
                    ...form,
                    remarkCategory: category,
                    remarkReason: remarkOptions[category][0]
                  });
                }}
              >
                {Object.keys(remarkOptions).map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Remark Reason</label>
              <select
                value={form.remarkReason}
                onChange={e => setForm({
                  ...form,
                  remarkReason: e.target.value
                })}
              >
                {remarkOptions[form.remarkCategory].map(reason => (
                  <option key={reason} value={reason}>
                    {reason}
                  </option>
                ))}
              </select>
            </div>

            <div className="full-width">
              <label>Additional Remarks</label>
              <textarea
                value={form.additionalRemarks}
                onChange={e => setForm({
                  ...form,
                  additionalRemarks: e.target.value
                })}
                placeholder="Enter customer feedback..."
              />
            </div>

            <div>
              <label>Next Follow-up Date</label>
              <input
                type="date"
                value={form.followupDate}
                onChange={e => setForm({
                  ...form,
                  followupDate: e.target.value
                })}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="primary-btn">
                Save Call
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
          <h2>Assigned Follow-up Cases</h2>
          <span className="date-label">{cases.length} Cases</span>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Mobile</th>
                <th>Vehicle</th>
                <th>VIN</th>
                <th>Caller</th>
                <th>Status</th>
                <th>Total Calls</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {cases.map(item => {
                const details = getDetails(item.serviceJobId);

                const totalCalls = calls.filter(
                  call => call.followupCaseId === item.id
                ).length;

                const caller = users.find(
                  user => user.id === item.callerId
                );

                return (
                  <tr key={item.id}>
                    <td>{details.customer?.name}</td>
                    <td>{details.customer?.mobile}</td>
                    <td>{details.vehicle?.model}</td>
                    <td>{details.vehicle?.vin}</td>
                    <td>{caller?.fullName}</td>
                    <td>
                      <span className="status pending">
                        {item.status}
                      </span>
                    </td>
                    <td>{totalCalls}</td>
                    <td>
                      <button
                        className="primary-btn small-btn"
                        onClick={() => openCallForm(item.id)}
                      >
                        Record Call
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Followups;
