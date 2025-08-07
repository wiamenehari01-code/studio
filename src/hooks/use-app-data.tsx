'use client';

import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import type { Employee, Payslip } from '@/lib/types';
import { MOCK_EMPLOYEES, MOCK_PAYSLIPS } from '@/lib/mock-data';

interface AppDataContextType {
  employees: Employee[];
  payslips: Payslip[];
  addEmployee: (employee: Omit<Employee, 'id' | 'createdAt'>) => void;
  addPayslip: (payslip: Omit<Payslip, 'id'>) => void;
  getEmployeeById: (id: string) => Employee | undefined;
  getPayslipsByEmployeeId: (employeeId: string) => Payslip[];
}

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>(MOCK_EMPLOYEES);
  const [payslips, setPayslips] = useState<Payslip[]>(MOCK_PAYSLIPS);

  const addEmployee = (employeeData: Omit<Employee, 'id' | 'createdAt'>) => {
    const newEmployee: Employee = {
      ...employeeData,
      id: `emp-${Date.now()}`,
      createdAt: new Date(),
    };
    setEmployees((prev) => [newEmployee, ...prev]);
  };

  const addPayslip = (payslipData: Omit<Payslip, 'id'>) => {
    const newPayslip: Payslip = {
      ...payslipData,
      id: `pay-${Date.now()}`,
    };
    setPayslips((prev) => [newPayslip, ...prev]);
  };

  const getEmployeeById = (id: string) => {
    return employees.find((e) => e.id === id);
  };

  const getPayslipsByEmployeeId = (employeeId: string) => {
    return payslips.filter((p) => p.employeeId === employeeId).sort((a,b) => b.payPeriodEnd.getTime() - a.payPeriodEnd.getTime());
  };

  const value = useMemo(() => ({
    employees,
    payslips,
    addEmployee,
    addPayslip,
    getEmployeeById,
    getPayslipsByEmployeeId,
  }), [employees, payslips]);

  return (
    <AppDataContext.Provider value={value}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (context === undefined) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return context;
}
