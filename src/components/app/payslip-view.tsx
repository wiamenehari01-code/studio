'use client';

import type { Payslip } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Printer } from 'lucide-react';

interface PayslipViewProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payslip: Payslip;
}

export function PayslipView({ open, onOpenChange, payslip }: PayslipViewProps) {
  const handlePrint = () => {
    const printContent = document.getElementById('payslip-print-area');
    const originalContents = document.body.innerHTML;
    if (printContent) {
        document.body.innerHTML = printContent.innerHTML;
        window.print();
        document.body.innerHTML = originalContents;
        window.location.reload(); // to re-attach event listeners
    }
  };
  
  const totalDeductions = payslip.deductions.reduce((sum, item) => sum + item.amount, 0);
  const totalTaxes = payslip.taxes.reduce((sum, item) => sum + item.amount, 0);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <div id="payslip-print-area">
          <style>{`
            @media print {
              body {
                background-color: #fff !important;
              }
              .no-print {
                display: none !important;
              }
              #payslip-print-area {
                font-size: 12px;
                color: #000;
              }
            }
          `}</style>
          <DialogHeader>
            <DialogTitle className="text-2xl">Bulletin de Paie</DialogTitle>
          </DialogHeader>
          <div className="py-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold">Période</h3>
                <p className="text-muted-foreground">{formatDate(payslip.payPeriodStart)} au {formatDate(payslip.payPeriodEnd)}</p>
              </div>
            </div>
            <Separator />
            <div className="grid grid-cols-3 gap-4">
                <div className='font-semibold'>Description</div>
                <div className='font-semibold text-right'>Montant</div>
                <div className='font-semibold text-right'>Total</div>
            </div>
            <Separator />
            <div className="grid grid-cols-3 gap-4">
                <div>Salaire de base</div>
                <div className="text-right">{payslip.hoursWorked}h</div>
                <div className="text-right font-medium">{formatCurrency(payslip.grossPay)}</div>
            </div>
            <div className="grid grid-cols-3 gap-4 font-semibold">
                <div>Salaire Brut</div>
                <div></div>
                <div className="text-right">{formatCurrency(payslip.grossPay)}</div>
            </div>
            <Separator />
            <div className="grid grid-cols-3 gap-4 mt-4">
                <div className='font-semibold'>Déductions</div>
            </div>
             {payslip.deductions.map((item, index) => (
              <div key={`ded-${index}`} className="grid grid-cols-3 gap-4 text-muted-foreground">
                <div>{item.type}</div>
                <div></div>
                <div className="text-right">-{formatCurrency(item.amount)}</div>
              </div>
            ))}
             <div className="grid grid-cols-3 gap-4 mt-4">
                <div className='font-semibold'>Impôts</div>
            </div>
            {payslip.taxes.map((item, index) => (
              <div key={`tax-${index}`} className="grid grid-cols-3 gap-4 text-muted-foreground">
                <div>{item.type}</div>
                <div></div>
                <div className="text-right">-{formatCurrency(item.amount)}</div>
              </div>
            ))}
            <Separator />
            <div className="grid grid-cols-3 gap-4 text-lg font-bold">
                <div>Salaire Net à Payer</div>
                <div></div>
                <div className="text-right">{formatCurrency(payslip.netPay)}</div>
            </div>
          </div>
        </div>
        <DialogFooter className="no-print">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>Fermer</Button>
          <Button onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" />
            Imprimer / Télécharger en PDF
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
