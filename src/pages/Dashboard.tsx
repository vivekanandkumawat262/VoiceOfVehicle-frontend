
import {
  Users,
  Car,
  PhoneCall,
  CalendarCheck,
  Phone,
  PhoneMissed
} from "lucide-react";

import StatCard from "../components/StatCard";
import DataTable from "../components/DataTable";

function Dashboard() {
  const stats = [
    { title: "Total Customers", value: 1250, icon: Users, color: "blue" },
    { title: "Total Vehicles", value: 1480, icon: Car, color: "purple" },
    { title: "Pending Follow-ups", value: 185, icon: PhoneCall, color: "orange" },
    { title: "Appointments", value: 42, icon: CalendarCheck, color: "green" },
    { title: "Contacted Today", value: 86, icon: Phone, color: "blue" },
    { title: "Unsuccessful Calls", value: 24, icon: PhoneMissed, color: "red" }
  ];

  const rows = [
    ["SHRI CHANDRA", "HF DELUXE", "MBLHAW435S9E00399", "9024335741", "Amit Kumar", "Pending"],
    ["MUSTAK ALI", "SPLENDOR+ XTEC 2.0", "MBLHAW334THF34197", "9024514973", "Priya Singh", "Contacted"],
    ["DURJAN DAN", "SPLENDOR +", "MBLHAW235P4C07435", "9460087097", "Amit Kumar", "Pending"],
    ["PRATAP RAM", "SPLENDOR +", "MBLHAW229P4K07698", "8875352235", "Priya Singh", "Completed"]
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to Vehicle Service Follow-up Management.</p>
        </div>
        <span className="date-label">
          Service Management Overview
        </span>
      </div>

      <div className="stats-grid">
        {stats.map(stat => (
          <StatCard key={stat.title} {...stat} />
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
        rows={rows}
      />
    </div>
  );
}

export default Dashboard;
