
import {
  callAttempts,
  followupCases,
  users
} from "../data/mockData";

import StatCard from "../components/StatCard";
import {
  Phone,
  PhoneMissed,
  CalendarCheck,
  Users
} from "lucide-react";

function Reports() {
  const totalCalls = callAttempts.length;

  const contacted = callAttempts.filter(
    c => c.contacted === "Yes"
  ).length;

  const unsuccessful = callAttempts.filter(
    c => c.contacted === "No"
  ).length;

  const appointments = callAttempts.filter(
    c => c.remarkCategory === "Appointment"
  ).length;

  const categories = [
    "CallNotSuccess",
    "ServiceDone",
    "CustomerBusy",
    "NotInterested",
    "Appointment"
  ];

  const callerReports = users
    .filter(user => user.role === "Caller")
    .map(user => {
      const assigned = followupCases.filter(
        f => f.callerId === user.id
      ).length;

      const calls = callAttempts.filter(
        c => c.employeeId === user.id
      );

      return {
        name: user.fullName,
        assigned,
        total: calls.length,
        contacted: calls.filter(c => c.contacted === "Yes").length,
        unsuccessful: calls.filter(c => c.contacted === "No").length
      };
    });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Performance Reports</h1>
          <p>Monitor customer calling and caller performance.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Calls" value={totalCalls} icon={Phone} color="blue" />
        <StatCard title="Contacted" value={contacted} icon={Users} color="green" />
        <StatCard title="Unsuccessful" value={unsuccessful} icon={PhoneMissed} color="red" />
        <StatCard title="Appointments" value={appointments} icon={CalendarCheck} color="purple" />
      </div>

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
              {categories.map(category => (
                <tr key={category}>
                  <td>{category}</td>
                  <td>
                    {callAttempts.filter(
                      call => call.remarkCategory === category
                    ).length}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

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
              {callerReports.map(caller => (
                <tr key={caller.name}>
                  <td>{caller.name}</td>
                  <td>{caller.assigned}</td>
                  <td>{caller.total}</td>
                  <td>{caller.contacted}</td>
                  <td>{caller.unsuccessful}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reports;
