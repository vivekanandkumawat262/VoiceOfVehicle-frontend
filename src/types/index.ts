
export type UserRole = "Admin" | "Manager" | "Caller";

export interface AppUser {
  id: number;
  fullName: string;
  email: string;
  role: UserRole;
  status: "Active" | "Inactive";
}

export interface Customer {
  id: number;
  name: string;
  mobile: string;
}

export interface Vehicle {
  id: number;
  customerId: number;
  vin: string;
  model: string;
  licenseNumber: string;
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

export interface FollowupCase {
  id: number;
  serviceJobId: number;
  callerId: number;
  assignedBy: number;
  status: "Pending" | "In Progress" | "Completed";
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
