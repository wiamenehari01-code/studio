import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Employee, Payslip } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount);
}

export function exportPayrollToCsv(employees: Employee[], payslips: Payslip[]): void {
  const headers = [
    'Payslip ID',
    'Employee ID',
    'Employee Name',
    'Pay Period Start',
    'Pay Period End',
    'Hours Worked',
    'Hourly Rate',
    'Gross Pay',
    'Total Deductions',
    'Total Taxes',
    'Net Pay'
  ];

  const payslipRows = payslips.map(p => {
    const employee = employees.find(e => e.id === p.employeeId);
    if (!employee) return null;

    const totalDeductions = p.deductions.reduce((acc, d) => acc + d.amount, 0);
    const totalTaxes = p.taxes.reduce((acc, t) => acc + t.amount, 0);

    return [
      p.id,
      p.employeeId,
      employee.name,
      formatDate(p.payPeriodStart),
      formatDate(p.payPeriodEnd),
      p.hoursWorked,
      employee.hourlyRate,
      p.grossPay,
      totalDeductions,
      totalTaxes,
      p.netPay
    ].join(',');
  }).filter(Boolean);

  const csvContent = [headers.join(','), ...payslipRows].join('\n');
  const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `payroll_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
