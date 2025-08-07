'use client';

import React from 'react';
import type { Payslip } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { PayslipView } from '@/components/app/payslip-view';
import { formatCurrency, formatDate } from '@/lib/utils';
import { History, FileText } from 'lucide-react';
import { Badge } from '../ui/badge';

interface PaymentHistoryProps {
  payslips: Payslip[];
}

export function PaymentHistory({ payslips }: PaymentHistoryProps) {
  const [selectedPayslip, setSelectedPayslip] = React.useState<Payslip | null>(null);

  if (payslips.length === 0) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <div className='flex items-center gap-2'>
                        <History />
                        Historique de Paiement
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6 text-center text-muted-foreground">
                Aucun historique de paiement pour cet employé.
            </CardContent>
        </Card>
    )
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>
            <div className='flex items-center gap-2'>
                <History />
                Historique de Paiement
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Période</TableHead>
                <TableHead className="hidden sm:table-cell">Salaire Brut</TableHead>
                <TableHead className="hidden md:table-cell">Salaire Net</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payslips.map((payslip) => (
                <TableRow key={payslip.id}>
                  <TableCell>
                    <div className="font-medium">{formatDate(payslip.payPeriodStart)} - {formatDate(payslip.payPeriodEnd)}</div>
                    {payslip.complianceIssues.length > 0 && <Badge variant="destructive" className='mt-1'>Problème de conformité</Badge>}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{formatCurrency(payslip.grossPay)}</TableCell>
                  <TableCell className="hidden md:table-cell font-semibold">{formatCurrency(payslip.netPay)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" onClick={() => setSelectedPayslip(payslip)}>
                      <FileText className="h-4 w-4 mr-2" />
                      Voir le bulletin
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {selectedPayslip && (
        <PayslipView
          payslip={selectedPayslip}
          open={!!selectedPayslip}
          onOpenChange={(isOpen) => !isOpen && setSelectedPayslip(null)}
        />
      )}
    </>
  );
}
