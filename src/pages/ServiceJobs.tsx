
import { serviceJobs, vehicles, customers } from "../data/mockData";
import DataTable from "../components/DataTable";

function ServiceJobs() {
  const rows = serviceJobs.map(job => {
    const vehicle = vehicles.find(v => v.id === job.vehicleId);
    const customer = customers.find(c => c.id === vehicle?.customerId);

    return [
      job.id,
      customer?.name ?? "Unknown",
      vehicle?.vin ?? "Unknown",
      vehicle?.model ?? "Unknown",
      job.invoiceDate,
      job.previousJobCardType,
      job.nextServiceDueDate,
      job.lastJobCardKms,
      job.lastJobCardOrganization
    ];
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Service Jobs</h1>
          <p>Manage vehicle service and next service due information.</p>
        </div>
      </div>

      <DataTable
        title="Service Job Records"
        columns={[
          "Job ID",
          "Customer",
          "VIN",
          "Model",
          "Invoice Date",
          "Previous Job Type",
          "Next Due Date",
          "Last KM",
          "Organization"
        ]}
        rows={rows}
      />
    </div>
  );
}

export default ServiceJobs;
