'use client';

import React from 'react';
import { useParams, notFound } from 'next/navigation';
import { useAppData } from '@/hooks/use-app-data';
import { AppHeader } from '@/components/app/app-header';
import { EmployeeDetails } from '@/components/app/employee-details';
import { PaymentHistory } from '@/components/app/payment-history';
import { RunPayrollDialog } from '@/components/app/run-payroll-dialog';
import { Button } from '@/components/ui/button';
import { Rocket } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function EmployeePage() {
  const params = useParams();
  const { getEmployeeById, getPayslipsByEmployeeId } = useAppData();
  const [isPayrollDialogOpen, setIsPayrollDialogOpen] = React.useState(false);

  const employeeId = typeof params.id === 'string' ? params.id : '';
  const employee = getEmployeeById(employeeId);
  const payslips = getPayslipsByEmployeeId(employeeId);

  if (!employee) {
    // Show skeleton or loading state while data is being fetched client-side
    return (
        <div className="p-6 space-y-4">
            <Skeleton className="h-10 w-1/4" />
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-64 w-full" />
        </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
        <AppHeader title={employee.name}>
            <Button onClick={() => setIsPayrollDialogOpen(true)}>
                <Rocket />
                Lancer la paie
            </Button>
        </AppHeader>
        <main className="flex-1 p-6 space-y-6">
            <EmployeeDetails employee={employee} />
            <PaymentHistory payslips={payslips} />
        </main>
        <RunPayrollDialog 
            open={isPayrollDialogOpen} 
            onOpenChange={setIsPayrollDialogOpen} 
            employee={employee}
        />
    </div>
  );
}
