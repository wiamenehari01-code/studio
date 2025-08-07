'use client';

import React from 'react';
import { Plus, Download } from 'lucide-react';
import { useAppData } from '@/hooks/use-app-data';
import { Button } from '@/components/ui/button';
import { EmployeeList } from '@/components/app/employee-list';
import { AddEmployeeDialog } from '@/components/app/add-employee-dialog';
import { AppHeader } from '@/components/app/app-header';
import { exportPayrollToCsv } from '@/lib/utils';

export default function DashboardPage() {
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = React.useState(false);
  const { employees, payslips } = useAppData();

  const handleExport = () => {
    exportPayrollToCsv(employees, payslips);
  };

  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Employés">
        <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleExport}>
                <Download />
                Exporter en CSV
            </Button>
            <Button onClick={() => setIsAddEmployeeOpen(true)}>
                <Plus />
                Ajouter un employé
            </Button>
        </div>
      </AppHeader>
      <main className="flex-1 p-6">
        <EmployeeList employees={employees} />
      </main>
      <AddEmployeeDialog open={isAddEmployeeOpen} onOpenChange={setIsAddEmployeeOpen} />
    </div>
  );
}
