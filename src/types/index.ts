
export type UserRole = "Admin" | "Manager" | "Caller";

export interface AppUser {
  id: number;
  fullName: string;
  email: string;
  role: UserRole;
  status: "Active" | "Inactive";
}

 

export interface Vehicle {
  id: number;
  customer_id: number;
  customer_name: string;
  vin: string;
  model: string;
  license_number: string;
}

export interface Customer {
  id: number;
  name: string;
  mobile: string;
  vehicles?: {
    id: number;
    vin: string;
    model: string;
    license_number: string;
  }[];
}

export interface ServiceJob {
  id: number;
  vehicleId: number;
  invoiceDate: string;
  previousJobCardType: string;
  nextServiceDueDate: string;
  lastJobCardKms: number;
  lastJobCardOrganization: string;
}

export interface FollowupCaseRow {
  followup_case_id: number;
  status: "Pending" | "Assigned" | "In Progress" | "Completed" | "Cancelled";
  caller_name: string | null;
  service_job_id: number;
  invoice_date: string | null;
  next_service_due_date: string | null;
  last_job_card_kms_run: number | null;
  vin: string;
  model: string | null;
  license_number: string | null;
  customer_id: number;
  customer_name: string;
  mobile_number: string;
  total_calls: number;
  next_followup_date: string | null;
}

export interface RemarkCategory {
  id: number;
  category_name: string;
}

export interface RemarkReason {
  id: number;
  category_id: number;
  reason_name: string;
}

export interface CallHistoryItem {
  id: number;
  call_number: number;
  call_date: string;
  contacted_status: "Yes" | "No";
  category: string | null;
  reason: string | null;
  additional_remarks: string | null;
  followup_date: string | null;
  caller_name: string;
}

export interface CallCreatePayload {
  call_date: string;
  contacted_status: "Yes" | "No";
  remark_category_id: number | null;
  remark_reason_id: number | null;
  additional_remarks: string | null;
  followup_date: string | null;
}


export interface CallAttempt {
  id: number;
  followupCaseId: number;
  callNumber: number;
  callDate: string;
  contacted: "Yes" | "No";
  remarkCategory: string;
  remarkReason: string;
  additionalRemarks: string;
  followupDate: string;
  employeeId: number;
}

export interface TableColumn<T> {
  key: keyof T;
  label: string;
}



export interface AllCallHistory {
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
  customer_name: string;
  mobile_number: string;
  vin: string;
  vehicle_model: string | null;
  case_status: string;
}
