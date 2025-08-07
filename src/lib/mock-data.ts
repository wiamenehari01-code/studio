import type { Employee, Payslip } from './types';

export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 'emp-1',
    name: 'Marie Dubois',
    email: 'marie.dubois@example.com',
    phone: '06 12 34 56 78',
    address: '123 Rue de la Paix, 75001 Paris',
    hourlyRate: 25,
    createdAt: new Date('2022-01-15'),
  },
  {
    id: 'emp-2',
    name: 'Jean Martin',
    email: 'jean.martin@example.com',
    phone: '07 87 65 43 21',
    address: '45 Avenue des Champs-Élysées, 75008 Paris',
    hourlyRate: 30,
    createdAt: new Date('2021-11-20'),
  },
    {
    id: 'emp-3',
    name: 'Sophie Bernard',
    email: 'sophie.bernard@example.com',
    phone: '06 55 44 33 22',
    address: '78 Boulevard Saint-Germain, 75005 Paris',
    hourlyRate: 22.5,
    createdAt: new Date('2023-03-10'),
  },
];

export const MOCK_PAYSLIPS: Payslip[] = [
  {
    id: 'pay-1',
    employeeId: 'emp-1',
    payPeriodStart: new Date('2023-05-01'),
    payPeriodEnd: new Date('2023-05-31'),
    hoursWorked: 151.67,
    grossPay: 3791.75,
    deductions: [{ type: 'Mutuelle', amount: 50 }],
    taxes: [{ type: 'Impôt sur le revenu', amount: 379.18 }],
    netPay: 3362.57,
    complianceIssues: [],
  },
    {
    id: 'pay-2',
    employeeId: 'emp-2',
    payPeriodStart: new Date('2023-05-01'),
    payPeriodEnd: new Date('2023-05-31'),
    hoursWorked: 160,
    grossPay: 4800,
    deductions: [{ type: 'Tickets Restaurant', amount: 90 }],
    taxes: [{ type: 'Impôt sur le revenu', amount: 650 }],
    netPay: 4060,
    complianceIssues: [],
  },
];
