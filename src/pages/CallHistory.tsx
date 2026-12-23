
import { useEffect, useMemo, useState } from "react";

import { apiRequest } from "../services/api";

import type { AllCallHistory } from "../types";

function CallHistory() {

  // ==========================================
  // STATES
  // ==========================================

  const [rows, setRows] = useState<AllCallHistory[]>([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [contactFilter, setContactFilter] = useState("All");

  const [dateFilter, setDateFilter] = useState("");

  // ==========================================
  // FETCH ALL CALL HISTORY
  // ==========================================

  const fetchCallHistory = async () => {

    try {

      setLoading(true);

      setError("");

      const data = await apiRequest<AllCallHistory[]>(
        "/api/followups/calls/history"
      );

      setRows(data);

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Unable to fetch call history"
      );

    } finally {

      setLoading(false);

    }

  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================

  useEffect(() => {

    fetchCallHistory();

  }, []);

  // ==========================================
  // SEARCH AND FILTER
  // ==========================================

  const filteredRows = useMemo(() => {

    return rows.filter(call => {

      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        call.customer_name.toLowerCase().includes(searchText) ||

        call.mobile_number.includes(searchText) ||

        call.vin.toLowerCase().includes(searchText) ||

        call.caller_name.toLowerCase().includes(searchText);

      const matchesContact =
        contactFilter === "All" ||
        call.contacted_status === contactFilter;

      const matchesDate =
        !dateFilter ||
        call.call_date === dateFilter;

      return (
        matchesSearch &&
        matchesContact &&
        matchesDate
      );

    });

  }, [rows, search, contactFilter, dateFilter]);

  // ==========================================
  // RENDER
  // ==========================================

  return (

    <div>

      {/* PAGE HEADER */}

      <div className="page-header">

        <div>

          <h1>Call History</h1>

          <p>
            View complete customer calling history.
          </p>

        </div>

        <button
          className="primary-btn"
          onClick={fetchCallHistory}
          disabled={loading}
        >

          {loading ? "Refreshing..." : "Refresh"}

        </button>

      </div>

      {/* ERROR MESSAGE */}

      {error && (

        <div className="error-message">

          {error}

        </div>

      )}

      {/* ==================================
          CALL HISTORY TABLE
      ================================== */}

      <div className="table-card">

        {/* TABLE HEADER */}

        <div className="table-header">

          <h2>All Call Attempts</h2>

          <span className="date-label">

            {filteredRows.length} / {rows.length} Attempts

          </span>

        </div>

        {/* ==================================
            FILTER SECTION
        ================================== */}

        <div className="form-grid">

          {/* SEARCH */}

          <div>

            <label>Search</label>

            <input
              type="text"
              placeholder="Search customer, mobile, VIN, employee..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

          </div>

          {/* CONTACTED FILTER */}

          <div>

            <label>Contacted Status</label>

            <select
              value={contactFilter}
              onChange={e => setContactFilter(e.target.value)}
            >

              <option value="All">All</option>

              <option value="Yes">Yes</option>

              <option value="No">No</option>

            </select>

          </div>

          {/* DATE FILTER */}

          <div>

            <label>Call Date</label>

            <input
              type="date"
              value={dateFilter}
              onChange={e => setDateFilter(e.target.value)}
            />

          </div>

          {/* RESET FILTERS */}

          <div className="form-actions">

            <button
              type="button"
              className="secondary-btn"
              onClick={() => {

                setSearch("");

                setContactFilter("All");

                setDateFilter("");

              }}
            >

              Clear Filters

            </button>

          </div>

        </div>

        {/* ==================================
            TABLE
        ================================== */}

        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>Customer</th>

                <th>Mobile</th>

                <th>Vehicle</th>

                <th>VIN</th>

                <th>Case ID</th>

                <th>Call No.</th>

                <th>Call Date</th>

                <th>Contacted</th>

                <th>Category</th>

                <th>Reason</th>

                <th>Remarks</th>

                <th>Follow-up Date</th>

                <th>Employee</th>

                <th>Case Status</th>

              </tr>

            </thead>

            <tbody>

              {/* LOADING */}

              {loading ? (

                <tr>

                  <td colSpan={14}>

                    Loading call history...

                  </td>

                </tr>

              ) : filteredRows.length === 0 ? (

                <tr>

                  <td colSpan={14}>

                    No call history found.

                  </td>

                </tr>

              ) : (

                filteredRows.map(call => (

                  <tr key={call.id}>

                    <td>
                      {call.customer_name || "-"}
                    </td>

                    <td>
                      {call.mobile_number || "-"}
                    </td>

                    <td>
                      {call.vehicle_model || "-"}
                    </td>

                    <td>
                      {call.vin || "-"}
                    </td>

                    <td>
                      #{call.followup_case_id}
                    </td>

                    <td>
                      {call.call_number}
                    </td>

                    <td>
                      {call.call_date || "-"}
                    </td>

                    <td>

                      <span
                        className={`status ${
                          call.contacted_status === "Yes"
                            ? "completed"
                            : "cancelled"
                        }`}
                      >

                        {call.contacted_status}

                      </span>

                    </td>

                    <td>
                      {call.category || "-"}
                    </td>

                    <td>
                      {call.reason || "-"}
                    </td>

                    <td>
                      {call.additional_remarks || "-"}
                    </td>

                    <td>
                      {call.followup_date || "-"}
                    </td>

                    <td>
                      {call.caller_name || "Unknown"}
                    </td>

                    <td>

                      <span
                        className={`status ${
                          call.case_status
                            .toLowerCase()
                            .replace(/\s+/g, "-")
                        }`}
                      >

                        {call.case_status}

                      </span>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default CallHistory;
