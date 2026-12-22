
import { useState } from "react";
import {
  followupCases as initialCases,
  serviceJobs,
  vehicles,
  customers,
  users
} from "../data/mockData";

import type { FollowupCase } from "../types";

function Assignments() {
  const [data, setData] = useState<FollowupCase[]>(initialCases);
  const callers = users.filter(user => user.role === "Caller");

  const assignCaller = (caseId: number, callerId: number) => {
    setData(old =>
      old.map(item =>
        item.id === caseId
          ? { ...item, callerId }
          : item
      )
    );
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Caller Assignments</h1>
          <p>Assign follow-up cases to callers.</p>
        </div>
      </div>

      <div className="table-card">
        <div className="table-header">
          <h2>Follow-up Assignment List</h2>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Vehicle Model</th>
                <th>VIN</th>
                <th>Assigned Caller</th>
                <th>Case Status</th>
              </tr>
            </thead>

            <tbody>
              {data.map(item => {
                const job = serviceJobs.find(
                  j => j.id === item.serviceJobId
                );

                const vehicle = vehicles.find(
                  v => v.id === job?.vehicleId
                );

                const customer = customers.find(
                  c => c.id === vehicle?.customerId
                );

                return (
                  <tr key={item.id}>
                    <td>{customer?.name}</td>
                    <td>{vehicle?.model}</td>
                    <td>{vehicle?.vin}</td>
                    <td>
                      <select
                        value={item.callerId}
                        onChange={e => assignCaller(
                          item.id,
                          Number(e.target.value)
                        )}
                      >
                        {callers.map(caller => (
                          <option key={caller.id} value={caller.id}>
                            {caller.fullName}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>{item.status}</td>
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

export default Assignments;
