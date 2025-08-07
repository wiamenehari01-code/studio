export interface Deduction {
  type: string;
  amount: number;
}

export interface Tax {
  type: string;
  amount: number;
}

export interface Payslip {
  id: string;
  employeeId: string;
  payPeriodStart: Date;
  payPeriodEnd: Date;
  hoursWorked: number;
  grossPay: number;
  deductions: Deduction[];
  taxes: Tax[];
  netPay: number;
  complianceIssues: string[];
}

export interface Employee {
  id: string;
  name: string;
  address: string;
  email: string;
  phone: string;
  hourlyRate: number;
  createdAt: Date;
}
