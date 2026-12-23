
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

interface FollowupCase {
  followup_case_id: number;
  status: string;
  assigned_caller_id: number | null;
  caller_name: string | null;
  service_job_id: number;
  vin: string;
  model: string | null;
  customer_name: string;
  mobile_number: string;
}

interface Caller {
  id: number;
  full_name: string;
}

function Assignments() {
  const [cases, setCases] = useState<FollowupCase[]>([]);
  const [callers, setCallers] = useState<Caller[]>([]);

  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ==========================================
  // FETCH CASES AND CALLERS
  // ==========================================

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [caseData, callerData] = await Promise.all([
        apiRequest<FollowupCase[]>("/api/followups/"),
        apiRequest<Caller[]>("/api/followups/callers")
      ]);

      setCases(caseData);
      setCallers(callerData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load assignment data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ==========================================
  // ASSIGN CALLER
  // ==========================================

  const assignCaller = async (
    caseId: number,
    callerId: number
  ) => {
    if (!callerId) return;

    try {
      setSavingId(caseId);
      setError("");
      setSuccess("");

      await apiRequest("/api/followups/assign", {
        method: "POST",
        body: JSON.stringify({
          caller_id: callerId,
          followup_case_ids: [caseId]
        })
      });

      setSuccess("Caller assigned successfully.");

      // Refresh cases to get updated assignment and status.
      await fetchData();

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to assign caller"
      );
    } finally {
      setSavingId(null);
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="page-container">
        <p>Loading assignments...</p>
      </div>
    );
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Caller Assignments</h1>
          <p>Assign follow-up cases to callers.</p>
        </div>

        <button
          className="secondary-btn"
          onClick={fetchData}
          disabled={savingId !== null}
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {success && (
        <div className="success-message">
          {success}
        </div>
      )}

      <div className="table-card">
        <div className="table-header">
          <h2>Follow-up Assignment List</h2>
          <span>
            Total Cases: {cases.length}
          </span>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Case ID</th>
                <th>Customer</th>
                <th>Mobile</th>
                <th>Vehicle Model</th>
                <th>VIN</th>
                <th>Assigned Caller</th>
                <th>Case Status</th>
              </tr>
            </thead>

            <tbody>
              {cases.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    No follow-up cases found.
                  </td>
                </tr>
              ) : (
                cases.map(item => (
                  <tr key={item.followup_case_id}>
                    <td>
                      {item.followup_case_id}
                    </td>

                    <td>
                      {item.customer_name || "Unknown"}
                    </td>

                    <td>
                      {item.mobile_number || "-"}
                    </td>

                    <td>
                      {item.model || "-"}
                    </td>

                    <td>
                      {item.vin || "-"}
                    </td>

                    <td>
                      <select
                        value={item.assigned_caller_id ?? ""}
                        disabled={
                          savingId === item.followup_case_id ||
                          item.status === "Completed" ||
                          item.status === "Cancelled"
                        }
                        onChange={event => {
                          const callerId = Number(
                            event.target.value
                          );

                          if (callerId) {
                            assignCaller(
                              item.followup_case_id,
                              callerId
                            );
                          }
                        }}
                      >
                        <option value="" disabled>
                          Select Caller
                        </option>

                        {callers.map(caller => (
                          <option
                            key={caller.id}
                            value={caller.id}
                          >
                            {caller.full_name}
                          </option>
                        ))}
                      </select>

                      {savingId === item.followup_case_id && (
                        <small>Saving...</small>
                      )}
                    </td>

                    <td>
                      <span className={`status ${item.status
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}>
                        {item.status}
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

export default Assignments;
