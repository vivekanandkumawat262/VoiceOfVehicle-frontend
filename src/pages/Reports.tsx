
import { useEffect, useState } from "react";

import StatCard from "../components/StatCard";

import {
  Phone,
  PhoneMissed,
  CalendarCheck,
  Users
} from "lucide-react";

import { apiRequest } from "../services/api";

// ==========================================
// TYPES
// ==========================================

interface CallHistory {
  id: number;
  followup_case_id: number;
  call_number: number;
  call_date: string;
  contacted_status: "Yes" | "No";
  category: string | null;
  reason: string | null;
  additional_remarks: string | null;
  followup_date: string | null;
  caller_name: string;
  called_by_user_id: number;
}

interface FollowupCase {
  followup_case_id: number;
  status: string;
  assigned_caller_id: number | null;
}

interface Caller {
  id: number;
  full_name: string;
}

interface RemarkCategory {
  id: number;
  category_name: string;
}

interface CallerReport {
  id: number;
  name: string;
  assigned: number;
  total: number;
  contacted: number;
  unsuccessful: number;
}

// ==========================================
// COMPONENT
// ==========================================

function Reports() {
  const [calls, setCalls] = useState<CallHistory[]>([]);
  const [cases, setCases] = useState<FollowupCase[]>([]);
  const [callers, setCallers] = useState<Caller[]>([]);
  const [categories, setCategories] = useState<RemarkCategory[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH REPORT DATA
  // ==========================================

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        callData,
        caseData,
        callerData,
        categoryData
      ] = await Promise.all([
        apiRequest<CallHistory[]>(
          "/api/followups/calls/history"
        ),

        apiRequest<FollowupCase[]>(
          "/api/followups/"
        ),

        apiRequest<Caller[]>(
          "/api/followups/callers"
        ),

        apiRequest<RemarkCategory[]>(
          "/api/followups/categories"
        )
      ]);

      setCalls(callData);
      setCases(caseData);
      setCallers(callerData);
      setCategories(categoryData);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load reports"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // ==========================================
  // SUMMARY STATISTICS
  // ==========================================

  const totalCalls = calls.length;

  const contacted = calls.filter(
    call => call.contacted_status === "Yes"
  ).length;

  const unsuccessful = calls.filter(
    call => call.contacted_status === "No"
  ).length;

  const appointments = calls.filter(
    call => call.category === "Appointment"
  ).length;

  // ==========================================
  // REMARK CATEGORY SUMMARY
  // ==========================================

  const categoryReports = categories.map(category => {
    const total = calls.filter(
      call => call.category === category.category_name
    ).length;

    return {
      name: category.category_name,
      total
    };
  });

  // ==========================================
  // CALLER PERFORMANCE
  // ==========================================

  const callerReports: CallerReport[] = callers.map(caller => {
    const assigned = cases.filter(
      item => item.assigned_caller_id === caller.id
    ).length;

    const callerCalls = calls.filter(
      call => call.called_by_user_id === caller.id
    );

    const callerContacted = callerCalls.filter(
      call => call.contacted_status === "Yes"
    ).length;

    const callerUnsuccessful = callerCalls.filter(
      call => call.contacted_status === "No"
    ).length;

    return {
      id: caller.id,
      name: caller.full_name,
      assigned,
      total: callerCalls.length,
      contacted: callerContacted,
      unsuccessful: callerUnsuccessful
    };
  });

  // ==========================================
  // LOADING STATE
  // ==========================================

  if (loading) {
    return (
      <div>
        <p>Loading performance reports...</p>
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
          <h1>Performance Reports</h1>
          <p>
            Monitor customer calling and caller performance.
          </p>
        </div>

        <button
          className="secondary-btn"
          onClick={fetchReports}
        >
          Refresh Reports
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {/* ======================================
          SUMMARY CARDS
      ====================================== */}

      <div className="stats-grid">
        <StatCard
          title="Total Calls"
          value={totalCalls}
          icon={Phone}
          color="blue"
        />

        <StatCard
          title="Contacted"
          value={contacted}
          icon={Users}
          color="green"
        />

        <StatCard
          title="Unsuccessful"
          value={unsuccessful}
          icon={PhoneMissed}
          color="red"
        />

        <StatCard
          title="Appointments"
          value={appointments}
          icon={CalendarCheck}
          color="purple"
        />
      </div>

      {/* ======================================
          REMARK CATEGORY SUMMARY
      ====================================== */}

      <div className="table-card">
        <div className="table-header">
          <h2>Remark Category Summary</h2>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Total Calls</th>
              </tr>
            </thead>

            <tbody>
              {categoryReports.length === 0 ? (
                <tr>
                  <td colSpan={2}>
                    No remark categories found.
                  </td>
                </tr>
              ) : (
                categoryReports.map(category => (
                  <tr key={category.name}>
                    <td>{category.name}</td>
                    <td>{category.total}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ======================================
          CALLER PERFORMANCE
      ====================================== */}

      <div className="table-card report-spacing">
        <div className="table-header">
          <h2>Caller Performance</h2>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Caller Name</th>
                <th>Assigned Cases</th>
                <th>Total Calls</th>
                <th>Contacted</th>
                <th>Unsuccessful</th>
              </tr>
            </thead>

            <tbody>
              {callerReports.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    No callers found.
                  </td>
                </tr>
              ) : (
                callerReports.map(caller => (
                  <tr key={caller.id}>
                    <td>{caller.name}</td>
                    <td>{caller.assigned}</td>
                    <td>{caller.total}</td>
                    <td>{caller.contacted}</td>
                    <td>{caller.unsuccessful}</td>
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

export default Reports;
