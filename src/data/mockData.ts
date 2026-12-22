
import type {
  AppUser,
  Customer,
  Vehicle,
  ServiceJob,
  FollowupCase,
  CallAttempt
} from "../types";

export const users: AppUser[] = [
  {
    id: 1,
    fullName: "Admin User",
    email: "admin@vehiclecare.com",
    role: "Admin",
    status: "Active"
  },
  {
    id: 2,
    fullName: "Rahul Sharma",
    email: "rahul@vehiclecare.com",
    role: "Manager",
    status: "Active"
  },
  {
    id: 3,
    fullName: "Amit Kumar",
    email: "amit@vehiclecare.com",
    role: "Caller",
    status: "Active"
  },
  {
    id: 4,
    fullName: "Priya Singh",
    email: "priya@vehiclecare.com",
    role: "Caller",
    status: "Active"
  }
];

export const customers: Customer[] = [
  { id: 1, name: "SHRI CHANDRA", mobile: "9024335741" },
  { id: 2, name: "MUSTAK ALI", mobile: "9024514973" },
  { id: 3, name: "DURJAN DAN", mobile: "9460087097" },
  { id: 4, name: "PRATAP RAM", mobile: "8875352235" }
];

export const vehicles: Vehicle[] = [
  {
    id: 1,
    customerId: 1,
    vin: "MBLHAW435S9E00399",
    model: "HF DELUXE",
    licenseNumber: "RJ05BB3189"
  },
  {
    id: 2,
    customerId: 2,
    vin: "MBLHAW334THF34197",
    model: "SPLENDOR+ XTEC 2.0",
    licenseNumber: "RJ04BS9281"
  },
  {
    id: 3,
    customerId: 3,
    vin: "MBLHAW235P4C07435",
    model: "SPLENDOR +",
    licenseNumber: "RJ04SV1568"
  },
  {
    id: 4,
    customerId: 4,
    vin: "MBLHAW229P4K07698",
    model: "SPLENDOR +",
    licenseNumber: "RJ04SW0857"
  }
];

export const serviceJobs: ServiceJob[] = [
  {
    id: 1,
    vehicleId: 1,
    invoiceDate: "2025-08-27",
    previousJobCardType: "FSC",
    nextServiceDueDate: "2026-12-25",
    lastJobCardKms: 8154,
    lastJobCardOrganization: "SHREE AASHAPURNA MOTORS"
  },
  {
    id: 2,
    vehicleId: 2,
    invoiceDate: "2026-07-07",
    previousJobCardType: "FSC",
    nextServiceDueDate: "2026-12-25",
    lastJobCardKms: 11907,
    lastJobCardOrganization: "SHREE AASHAPURNA MOTORS"
  },
  {
    id: 3,
    vehicleId: 3,
    invoiceDate: "2023-04-24",
    previousJobCardType: "General Repair",
    nextServiceDueDate: "2026-12-25",
    lastJobCardKms: 48726,
    lastJobCardOrganization: "SHREE AASHAPURNA MOTORS"
  },
  {
    id: 4,
    vehicleId: 4,
    invoiceDate: "2023-11-07",
    previousJobCardType: "Paid Service",
    nextServiceDueDate: "2026-12-25",
    lastJobCardKms: 31036,
    lastJobCardOrganization: "SHREE AASHAPURNA MOTORS"
  }
];

export const followupCases: FollowupCase[] = [
  {
    id: 1,
    serviceJobId: 1,
    callerId: 3,
    assignedBy: 2,
    status: "Pending"
  },
  {
    id: 2,
    serviceJobId: 2,
    callerId: 4,
    assignedBy: 2,
    status: "In Progress"
  },
  {
    id: 3,
    serviceJobId: 3,
    callerId: 3,
    assignedBy: 2,
    status: "Pending"
  },
  {
    id: 4,
    serviceJobId: 4,
    callerId: 4,
    assignedBy: 2,
    status: "Completed"
  }
];

export const callAttempts: CallAttempt[] = [
  {
    id: 1,
    followupCaseId: 1,
    callNumber: 1,
    callDate: "2026-12-21",
    contacted: "Yes",
    remarkCategory: "CustomerBusy",
    remarkReason: "Call Back",
    additionalRemarks: "Customer requested callback",
    followupDate: "2026-12-21",
    employeeId: 3
  },
  {
    id: 2,
    followupCaseId: 2,
    callNumber: 1,
    callDate: "2026-12-21",
    contacted: "Yes",
    remarkCategory: "Appointment",
    remarkReason: "New Appointment",
    additionalRemarks: "Appointment discussed",
    followupDate: "2026-12-23",
    employeeId: 4
  },
  {
    id: 3,
    followupCaseId: 3,
    callNumber: 1,
    callDate: "2026-12-21",
    contacted: "No",
    remarkCategory: "CallNotSuccess",
    remarkReason: "Call Not answered",
    additionalRemarks: "",
    followupDate: "2026-12-23",
    employeeId: 3
  }
];

export const remarkOptions: Record<string, string[]> = {
  CallNotSuccess: [
    "Wrong number",
    "Call Not answered",
    "Customer disconnected",
    "Ph Not Reachable",
    "Incoming not available"
  ],

  ServiceDone: [
    "Ph Switched off",
    "Service Done at other Dealer",
    "Service Done at Local Workshop",
    "Service done at workshop",
    "Other"
  ],

  CustomerBusy: [
    "Call Back",
    "Do not call back",
    "Call Back-Customer Abusing",
    "Call Attend by other person",
    "Other"
  ],

  NotInterested: [
    "High Charges Labour/ parts",
    "Previous complaint not resolved",
    "Time taken is more",
    "Staff owner behaviour issue",
    "Service center distance is more",
    "Shifted to new location",
    "Vehicle sold",
    "Do not call back - customer abusing",
    "No Specific Reason",
    "Sales document issue",
    "Part not available",
    "KM running is low",
    "Other"
  ],

  Appointment: [
    "New Appointment",
    "Appointment Rescheduled",
    "Appointment Follow Up Call",
    "Appointment Cancelled",
    "Appointment Converted"
  ]
};
