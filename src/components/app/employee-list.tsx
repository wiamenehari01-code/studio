'use client';

import Link from 'next/link';
import type { Employee } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency, formatDate } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';
import { Badge } from '../ui/badge';

interface EmployeeListProps {
  employees: Employee[];
}

export function EmployeeList({ employees }: EmployeeListProps) {
    if (employees.length === 0) {
        return (
            <Card>
                <CardContent className="p-6 text-center text-muted-foreground">
                    Aucun employé trouvé. Commencez par en ajouter un.
                </CardContent>
            </Card>
        )
    }

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nom</TableHead>
            <TableHead className="hidden md:table-cell">Email</TableHead>
            <TableHead className="hidden sm:table-cell">Taux Horaire</TableHead>
            <TableHead className="hidden lg:table-cell">Date d'arrivée</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {employees.map((employee) => (
            <TableRow key={employee.id} className="cursor-pointer">
              <TableCell>
                <Link href={`/employees/${employee.id}`} className="block hover:underline">
                    <div className="font-medium">{employee.name}</div>
                    <div className="text-sm text-muted-foreground md:hidden">{employee.email}</div>
                </Link>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <Link href={`/employees/${employee.id}`} className="block">
                    {employee.email}
                </Link>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Link href={`/employees/${employee.id}`} className="block">
                    <Badge variant="secondary">{formatCurrency(employee.hourlyRate)}</Badge>
                </Link>
              </TableCell>
              <TableCell className="hidden lg:table-cell">
                <Link href={`/employees/${employee.id}`} className="block">
                    {formatDate(employee.createdAt)}
                </Link>
              </TableCell>
              <TableCell className="text-right">
                <Link href={`/employees/${employee.id}`} className="block">
                    <ChevronRight className="h-4 w-4" />
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
