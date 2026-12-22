
import { callAttempts, followupCases, serviceJobs, vehicles, customers, users } from "../data/mockData";

function CallHistory() {
  const rows = callAttempts.map(call => {
    const followup = followupCases.find(
      f => f.id === call.followupCaseId
    );

    const job = serviceJobs.find(
      j => j.id === followup?.serviceJobId
    );

    const vehicle = vehicles.find(
      v => v.id === job?.vehicleId
    );

    const customer = customers.find(
      c => c.id === vehicle?.customerId
    );

    const employee = users.find(
      u => u.id === call.employeeId
    );

    return {
      ...call,
      customerName: customer?.name ?? "Unknown",
      mobile: customer?.mobile ?? "",
      vin: vehicle?.vin ?? "",
      employeeName: employee?.fullName ?? "Unknown"
    };
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Call History</h1>
          <p>View complete customer calling history.</p>
        </div>
      </div>

      <div className="table-card">
        <div className="table-header">
          <h2>All Call Attempts</h2>
          <span className="date-label">
            {rows.length} Attempts
          </span>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Mobile</th>
                <th>VIN</th>
                <th>Call No.</th>
                <th>Call Date</th>
                <th>Contacted</th>
                <th>Category</th>
                <th>Reason</th>
                <th>Follow-up Date</th>
                <th>Employee</th>
              </tr>
            </thead>

            <tbody>
              {rows.map(call => (
                <tr key={call.id}>
                  <td>{call.customerName}</td>
                  <td>{call.mobile}</td>
                  <td>{call.vin}</td>
                  <td>{call.callNumber}</td>
                  <td>{call.callDate}</td>
                  <td>{call.contacted}</td>
                  <td>{call.remarkCategory}</td>
                  <td>{call.remarkReason}</td>
                  <td>{call.followupDate}</td>
                  <td>{call.employeeName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CallHistory;
