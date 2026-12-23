
// import { useEffect, useMemo, useRef, useState } from "react";
// import { Upload, RefreshCw, Search } from "lucide-react";

// import DataTable from "../components/DataTable";
// import { apiRequest } from "../services/api";

// interface ServiceJob {
//   id: number;
//   vehicle_id: number;

//   invoice_date: string | null;
//   previous_job_card_type: string | null;
//   next_service_due_date: string | null;
//   last_job_card_kms_run: number | null;
//   last_job_card_organization: string | null;

//   vehicle: {
//     id: number;
//     vin: string;
//     model: string | null;
//     license_number: string | null;
//   };

//   customer: {
//     id: number;
//     name: string;
//     first_name: string;
//     last_name: string | null;
//     mobile_number: string;
//   };

//   followup_case_id: number | null;
// }

// interface ImportResult {
//   message: string;
//   total_rows: number;
//   imported: number;
//   skipped: number;
//   errors: {
//     row: number;
//     error: string;
//   }[];
// }

// function ServiceJobs() {
//   const [data, setData] = useState<ServiceJob[]>([]);

//   const [loading, setLoading] = useState(true);
//   const [uploading, setUploading] = useState(false);

//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");

//   const [importResult, setImportResult] =
//     useState<ImportResult | null>(null);

//   const fileInputRef = useRef<HTMLInputElement>(null);

//   // =====================================
//   // FETCH SERVICE JOBS
//   // =====================================

//   const fetchServiceJobs = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await apiRequest("/api/service-jobs/");

//       setData(response);

//     } catch (err) {
//       console.error(err);

//       setError(
//         err instanceof Error
//           ? err.message
//           : "Unable to load service jobs."
//       );

//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchServiceJobs();
//   }, []);

//   // =====================================
//   // SEARCH
//   // =====================================

//   const filtered = useMemo(() => {
//     const searchText = search.toLowerCase().trim();

//     return data.filter(job => {
//       const searchable = [
//         job.id,
//         job.customer.name,
//         job.customer.mobile_number,
//         job.vehicle.vin,
//         job.vehicle.model,
//         job.vehicle.license_number,
//         job.previous_job_card_type,
//         job.last_job_card_organization,
//       ]
//         .filter(Boolean)
//         .join(" ")
//         .toLowerCase();

//       return searchable.includes(searchText);
//     });
//   }, [data, search]);

//   // =====================================
//   // EXCEL IMPORT
//   // =====================================

//   const handleExcelImport = async (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     if (!/\.(xlsx|xlsm)$/i.test(file.name)) {
//       alert("Please select an Excel .xlsx or .xlsm file.");

//       e.target.value = "";
//       return;
//     }

//     const formData = new FormData();

//     formData.append("file", file);

//     try {
//       setUploading(true);
//       setError("");
//       setImportResult(null);

//       const response: ImportResult = await apiRequest(
//         "/api/service-jobs/import",
//         {
//           method: "POST",
//           body: formData,
//         }
//       );

//       setImportResult(response);

//       await fetchServiceJobs();

//       alert(
//         `Import completed!\nImported: ${response.imported}\nSkipped: ${response.skipped}`
//       );

//     } catch (err) {
//       console.error(err);

//       alert(
//         err instanceof Error
//           ? err.message
//           : "Excel import failed."
//       );

//     } finally {
//       setUploading(false);

//       if (fileInputRef.current) {
//         fileInputRef.current.value = "";
//       }
//     }
//   };

//   // =====================================
//   // TABLE DATA
//   // =====================================

//   const rows = filtered.map(job => [
//     job.id,

//     job.customer.name,

//     job.customer.mobile_number,

//     job.vehicle.vin,

//     job.vehicle.model ?? "-",

//     job.vehicle.license_number ?? "-",

//     job.invoice_date ?? "-",

//     job.previous_job_card_type ?? "-",

//     job.next_service_due_date ?? "-",

//     job.last_job_card_kms_run ?? "-",

//     job.last_job_card_organization ?? "-",

//     job.followup_case_id ?? "-"
//   ]);

//   // =====================================
//   // UI
//   // =====================================

//   return (
//     <div>

//       <div className="page-header">

//         <div>
//           <h1>Service Jobs</h1>

//           <p>
//             Manage vehicle service and next service due information.
//           </p>
//         </div>

//         <div className="service-job-actions">

//           <button
//             className="secondary-btn"
//             onClick={fetchServiceJobs}
//             disabled={loading}
//           >
//             <RefreshCw size={16} />
//             Refresh
//           </button>

//           <button
//             className="primary-btn"
//             onClick={() => fileInputRef.current?.click()}
//             disabled={uploading}
//           >
//             <Upload size={17} />

//             {uploading ? "Importing..." : "Import Excel"}
//           </button>

//           <input
//             ref={fileInputRef}
//             type="file"
//             accept=".xlsx,.xlsm"
//             hidden
//             onChange={handleExcelImport}
//           />

//         </div>

//       </div>

//       {/* ERROR */}

//       {error && (
//         <div className="error-message">
//           {error}
//         </div>
//       )}

//       {/* IMPORT RESULT */}

//       {importResult && (
//         <div className="form-card">

//           <h3>Excel Import Result</h3>

//           <p>Total Rows: {importResult.total_rows}</p>

//           <p>Successfully Imported: {importResult.imported}</p>

//           <p>Skipped Rows: {importResult.skipped}</p>

//           {importResult.errors.length > 0 && (
//             <>
//               <h4>Import Errors</h4>

//               {importResult.errors.map((item, index) => (
//                 <p key={index}>
//                   Row {item.row}: {item.error}
//                 </p>
//               ))}
//             </>
//           )}

//         </div>
//       )}

//       {/* SEARCH AND TABLE */}

//       <div className="table-card">

//         <div className="table-header">

//           <h2>
//             Service Job Records ({filtered.length})
//           </h2>

//           <div className="search-box">

//             <Search size={16} />

//             <input
//               className="filter-input"
//               placeholder="Search customer, VIN, mobile..."
//               value={search}
//               onChange={e => setSearch(e.target.value)}
//             />

//           </div>

//         </div>

//         {loading ? (

//           <div className="loading-message">
//             Loading service jobs...
//           </div>

//         ) : (

//           <div className="table-container">

//             <DataTable
//               title="Service Job Records"
//               columns={[
//                 "Job ID",
//                 "Customer",
//                 "Mobile",
//                 "VIN",
//                 "Model",
//                 "License Number",
//                 "Invoice Date",
//                 "Previous Job Type",
//                 "Next Due Date",
//                 "Last KM",
//                 "Organization",
//                 "Follow-up ID"
//               ]}
//               rows={rows}
//             />

//             {filtered.length === 0 && (
//               <p className="empty-message">
//                 No service jobs found.
//               </p>
//             )}

//           </div>

//         )}

//       </div>

//     </div>
//   );
// }

// export default ServiceJobs;





import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { Upload, RefreshCw, Search } from "lucide-react";

import DataTable from "../components/DataTable";
import { apiRequest } from "../services/api";

// =====================================
// TYPES
// =====================================

interface ServiceJob {
  id: number;
  vehicle_id: number;

  invoice_date: string | null;
  previous_job_card_type: string | null;
  next_service_due_date: string | null;
  last_job_card_kms_run: number | null;
  last_job_card_organization: string | null;

  vehicle: {
    id: number;
    vin: string;
    model: string | null;
    license_number: string | null;
  } | null;

  customer: {
    id: number;
    name?: string | null;
    first_name?: string | null;
    last_name?: string | null;
    mobile_number: string | null;
  } | null;

  followup_case_id: number | null;
}

interface ImportResult {
  message: string;
  total_rows: number;
  imported: number;
  skipped: number;
  errors: {
    row: number;
    error: string;
  }[];
}

// =====================================
// COMPONENT
// =====================================

function ServiceJobs() {
  const [data, setData] = useState<ServiceJob[]>([]);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [importResult, setImportResult] =
    useState<ImportResult | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // =====================================
  // FETCH SERVICE JOBS
  // =====================================

  const fetchServiceJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest<ServiceJob[]>(
        "/api/service-jobs/"
      );

      setData(Array.isArray(response) ? response : []);

    } catch (err) {
      console.error("Error fetching service jobs:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load service jobs."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServiceJobs();
  }, []);

  // =====================================
  // SEARCH
  // =====================================

  const filtered = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    if (!searchText) {
      return data;
    }

    return data.filter((job) => {
      const customerName =
        job.customer?.name ||
        `${job.customer?.first_name || ""} ${
          job.customer?.last_name || ""
        }`.trim();

      const searchable = [
        job.id,
        customerName,
        job.customer?.mobile_number,
        job.vehicle?.vin,
        job.vehicle?.model,
        job.vehicle?.license_number,
        job.previous_job_card_type,
        job.last_job_card_organization,
        job.next_service_due_date,
      ]
        .filter((value) => value !== null && value !== undefined)
        .join(" ")
        .toLowerCase();

      return searchable.includes(searchText);
    });
  }, [data, search]);

  // =====================================
  // EXCEL IMPORT
  // =====================================

  const handleExcelImport = async (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Validate Excel file
    if (!/\.(xlsx|xlsm)$/i.test(file.name)) {
      alert("Please select a valid Excel .xlsx or .xlsm file.");

      e.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);
      setError("");
      setImportResult(null);

      const response = await apiRequest<ImportResult>(
        "/api/service-jobs/import",
        {
          method: "POST",
          body: formData,
        }
      );

      setImportResult(response);

      // Refresh service job records after successful import
      await fetchServiceJobs();

      alert(
        `Import completed successfully!\n\n` +
        `Total Rows: ${response.total_rows}\n` +
        `Imported: ${response.imported}\n` +
        `Skipped: ${response.skipped}`
      );

    } catch (err) {
      console.error("Excel import error:", err);

      alert(
        err instanceof Error
          ? err.message
          : "Excel import failed."
      );

    } finally {
      setUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  // =====================================
  // TABLE DATA
  // =====================================

  const rows: string[][] = filtered.map((job) => {
    const customerName =
      job.customer?.name ||
      `${job.customer?.first_name || ""} ${
        job.customer?.last_name || ""
      }`.trim() ||
      "-";

    return [
      String(job.id),

      customerName,

      job.customer?.mobile_number || "-",

      job.vehicle?.vin || "-",

      job.vehicle?.model || "-",

      job.vehicle?.license_number || "-",

      job.invoice_date || "-",

      job.previous_job_card_type || "-",

      job.next_service_due_date || "-",

      job.last_job_card_kms_run != null
        ? String(job.last_job_card_kms_run)
        : "-",

      job.last_job_card_organization || "-",

      job.followup_case_id != null
        ? String(job.followup_case_id)
        : "-",
    ];
  });

  // =====================================
  // UI
  // =====================================

  return (
    <div>

      {/* PAGE HEADER */}

      <div className="page-header">

        <div>
          <h1>Service Jobs</h1>

          <p>
            Manage vehicle service and next service due information.
          </p>
        </div>

        <div className="service-job-actions">

          {/* REFRESH BUTTON */}

          <button
            type="button"
            className="secondary-btn"
            onClick={fetchServiceJobs}
            disabled={loading || uploading}
          >
            <RefreshCw size={16} />

            {loading ? "Refreshing..." : "Refresh"}
          </button>

          {/* EXCEL IMPORT BUTTON */}

          <button
            type="button"
            className="primary-btn"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            <Upload size={17} />

            {uploading ? "Importing..." : "Import Excel"}
          </button>

          {/* HIDDEN FILE INPUT */}

          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xlsm"
            hidden
            onChange={handleExcelImport}
          />

        </div>

      </div>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {/* IMPORT RESULT */}

      {importResult && (
        <div className="form-card">

          <h3>Excel Import Result</h3>

          <p>
            Total Rows: {importResult.total_rows}
          </p>

          <p>
            Successfully Imported: {importResult.imported}
          </p>

          <p>
            Skipped Rows: {importResult.skipped}
          </p>

          {importResult.errors?.length > 0 && (
            <>
              <h4>Import Errors</h4>

              {importResult.errors.map((item, index) => (
                <p key={`${item.row}-${index}`}>
                  Row {item.row}: {item.error}
                </p>
              ))}
            </>
          )}

        </div>
      )}

      {/* SERVICE JOB TABLE */}

      <div className="table-card">

        <div className="table-header">

          <h2>
            Service Job Records ({filtered.length})
          </h2>

          {/* SEARCH */}

          <div className="search-box">

            <Search size={16} />

            <input
              type="search"
              className="filter-input"
              placeholder="Search customer, VIN, mobile..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

        </div>

        {/* LOADING */}

        {loading ? (

          <div className="loading-message">
            Loading service jobs...
          </div>

        ) : (

          <div className="table-container">

            {filtered.length > 0 ? (

              <DataTable
                title="Service Job Records"
                columns={[
                  "Job ID",
                  "Customer",
                  "Mobile",
                  "VIN",
                  "Model",
                  "License Number",
                  "Invoice Date",
                  "Previous Job Type",
                  "Next Due Date",
                  "Last KM",
                  "Organization",
                  "Follow-up ID",
                ]}
                rows={rows}
              />

            ) : (

              <p className="empty-message">
                {error
                  ? "Unable to display service jobs."
                  : search
                    ? "No matching service jobs found."
                    : "No service job records available."}
              </p>

            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default ServiceJobs;
