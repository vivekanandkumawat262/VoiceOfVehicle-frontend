
import { useEffect, useState } from "react";
import {
  Users,
  Car,
  PhoneCall,
  CalendarCheck,
  Phone,
  PhoneMissed,
  RefreshCw
} from "lucide-react";

import StatCard from "../components/StatCard";
import DataTable from "../components/DataTable";
import { apiRequest } from "../services/api";

interface FollowupCase {
  followup_case_id: number;
  status: string;
  caller_name: string | null;
  service_job_id: number;
  customer_id: number;
  customer_name: string;
  mobile_number: string | null;
  vin: string;
  model: string | null;
  total_calls: number;
  next_followup_date: string | null;
}

interface CallHistory {
  id: number;
  followup_case_id: number;
  call_number: number;
  call_date: string;
  contacted_status: "Yes" | "No";
  category: string | null;
  reason: string | null;
  customer_name: string;
  caller_name: string;
}

function getTodayDate(): string {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDate(value: string | null): string {
  if (!value) return "-";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-IN");
}

function Dashboard() {
  const [followups, setFollowups] = useState<FollowupCase[]>([]);
  const [calls, setCalls] = useState<CallHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [followupData, callData] = await Promise.all([
        apiRequest<FollowupCase[]>("/api/followups/"),
        apiRequest<CallHistory[]>("/api/followups/calls/history")
      ]);

      setFollowups(Array.isArray(followupData) ? followupData : []);
      setCalls(Array.isArray(callData) ? callData : []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Unique customers and vehicles represented in follow-up cases.
  const totalCustomers = new Set(
    followups.map((item) => item.customer_id)
  ).size;

  const totalVehicles = new Set(
    followups.map((item) => item.vin)
  ).size;

  // Cases that are still open.
  const pendingFollowups = followups.filter((item) =>
    ["Pending", "Assigned", "In Progress"].includes(item.status)
  ).length;

  // Calls made today with successful contact.
  const today = getTodayDate();

  const contactedToday = calls.filter(
    (call) =>
      call.call_date?.slice(0, 10) === today &&
      call.contacted_status === "Yes"
  ).length;

  // All unsuccessful calls.
  const unsuccessfulCalls = calls.filter(
    (call) => call.contacted_status === "No"
  ).length;

  // Calls categorized as appointments.
  const appointments = calls.filter(
    (call) => call.category?.toLowerCase() === "appointment"
  ).length;

  const stats = [
    {
      title: "Total Customers",
      value: totalCustomers,
      icon: Users,
      color: "blue"
    },
    {
      title: "Total Vehicles",
      value: totalVehicles,
      icon: Car,
      color: "purple"
    },
    {
      title: "Pending Follow-ups",
      value: pendingFollowups,
      icon: PhoneCall,
      color: "orange"
    },
    {
      title: "Appointments",
      value: appointments,
      icon: CalendarCheck,
      color: "green"
    },
    {
      title: "Contacted Today",
      value: contactedToday,
      icon: Phone,
      color: "blue"
    },
    {
      title: "Unsuccessful Calls",
      value: unsuccessfulCalls,
      icon: PhoneMissed,
      color: "red"
    }
  ];

  // Most recent follow-up cases.
  const recentFollowups = followups.slice(0, 10);

  const rows = recentFollowups.map((item) => [
    item.customer_name || "-",
    item.model || "-",
    item.vin || "-",
    item.mobile_number || "-",
    item.caller_name || "Not Assigned",
    item.status || "-"
  ]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome to Vehicle Service Follow-up Management.
          </p>
        </div>

        <div className="date-label">
          Service Management Overview
        </div>
      </div>

      <div className="dashboard-toolbar">
        <span>
          {loading
            ? "Loading dashboard data..."
            : `Showing ${followups.length} follow-up records`}
        </span>

        <button
          type="button"
          className="refresh-button"
          onClick={fetchDashboardData}
          disabled={loading}
        >
          <RefreshCw size={16} />
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {error && (
        <div className="dashboard-error">
          {error}
        </div>
      )}

      <div className="stats-grid">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            {...stat}
            value={loading ? "..." : stat.value}
          />
        ))}
      </div>

      <DataTable
        title="Recent Follow-up Records"
        columns={[
          "Customer",
          "Vehicle Model",
          "VIN",
          "Mobile",
          "Caller",
          "Status"
        ]}
        rows={loading ? [] : rows}
      />

      {!loading && !error && recentFollowups.length === 0 && (
        <p className="empty-message">
          No follow-up records found.
        </p>
      )}
    </div>
  );
}

export default Dashboard;
