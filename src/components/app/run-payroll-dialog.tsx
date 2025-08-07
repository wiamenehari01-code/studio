'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { runPayrollWithComplianceCheck } from '@/app/actions';
import { useAppData } from '@/hooks/use-app-data';
import type { Employee } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2, AlertTriangle, CheckCircle, PartyPopper } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Separator } from '../ui/separator';
import { formatCurrency } from '@/lib/utils';
import { DatePickerWithRange } from '../ui/date-picker-with-range';
import type { DateRange } from 'react-day-picker';
import { add, startOfMonth } from 'date-fns';

const payrollSchema = z.object({
  hoursWorked: z.coerce.number().min(1, 'Les heures travaillées sont requises.'),
  payPeriod: z.object({
      from: z.date({required_error: "Date de début requise."}),
      to: z.date({required_error: "Date de fin requise."})
  }, {required_error: "Période de paie requise."}),
});

type PayrollFormValues = z.infer<typeof payrollSchema>;

type Step = 'form' | 'loading' | 'result';

interface RunPayrollDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employee: Employee;
}

export function RunPayrollDialog({ open, onOpenChange, employee }: RunPayrollDialogProps) {
  const { addPayslip } = useAppData();
  const { toast } = useToast();
  const [step, setStep] = React.useState<Step>('form');
  const [result, setResult] = React.useState<any>(null);

  const form = useForm<PayrollFormValues>({
    resolver: zodResolver(payrollSchema),
    defaultValues: {
        hoursWorked: 151.67,
        payPeriod: {
            from: startOfMonth(add(new Date(), {months: -1})),
            to: new Date()
        }
    },
  });
  
  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
        form.reset();
        setStep('form');
        setResult(null);
    }
    onOpenChange(isOpen);
  }

  const onSubmit = async (data: PayrollFormValues) => {
    setStep('loading');
    const response = await runPayrollWithComplianceCheck({
      employeeName: employee.name,
      hourlyRate: employee.hourlyRate,
      hoursWorked: data.hoursWorked,
    });
    setResult(response);
    
    if (response.success) {
      addPayslip({
        employeeId: employee.id,
        payPeriodStart: data.payPeriod.from,
        payPeriodEnd: data.payPeriod.to,
        hoursWorked: data.hoursWorked,
        ...response.data,
      });
    }
    setStep('result');
  };

  const renderContent = () => {
    switch(step) {
        case 'loading':
            return (
                <div className="flex flex-col items-center justify-center gap-4 py-12">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <p className="text-muted-foreground">Calcul en cours et vérification par l'IA...</p>
                </div>
            )
        case 'result':
            if (!result) return null;
            return (
                <div className='space-y-4'>
                    {result.success ? (
                         <Alert variant={result.data.complianceIssues.length > 0 ? 'destructive' : 'default'}>
                            {result.data.complianceIssues.length > 0 ? <AlertTriangle className="h-4 w-4" /> : <CheckCircle className='h-4 w-4'/>}
                            <AlertTitle>{result.data.complianceIssues.length > 0 ? "Problèmes de conformité détectés" : "Vérification de conformité réussie"}</AlertTitle>
                            <AlertDescription>
                                {result.data.complianceIssues.length > 0 
                                    ? <ul>{result.data.complianceIssues.map((issue: string, i: number) => <li key={i}>- {issue}</li>)}</ul>
                                    : "Aucun problème de conformité potentiel n'a été détecté par l'assistant IA."}
                            </AlertDescription>
                        </Alert>
                    ) : (
                        <Alert variant="destructive">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertTitle>Erreur</AlertTitle>
                            <AlertDescription>{result.error}</AlertDescription>
                        </Alert>
                    )}
                    {result.success && (
                        <div className='space-y-2 text-sm'>
                            <div className='flex justify-between'><span>Salaire Brut:</span> <span className='font-medium'>{formatCurrency(result.data.grossPay)}</span></div>
                            <Separator />
                            <div className='flex justify-between'><span>Salaire Net:</span> <span className='font-bold text-lg'>{formatCurrency(result.data.netPay)}</span></div>
                        </div>
                    )}
                    <DialogFooter>
                        <Button onClick={() => handleOpenChange(false)}>Fermer</Button>
                    </DialogFooter>
                </div>
            )
        case 'form':
        default:
            return (
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                        <FormField
                            control={form.control}
                            name="payPeriod"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                <FormLabel>Période de Paie</FormLabel>
                                <DatePickerWithRange
                                    date={field.value}
                                    onDateChange={field.onChange}
                                />
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                        control={form.control}
                        name="hoursWorked"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Heures Travaillées</FormLabel>
                            <FormControl>
                                <Input type="number" step="0.01" placeholder="151.67" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <DialogFooter>
                            <Button type="button" variant="ghost" onClick={() => handleOpenChange(false)}>Annuler</Button>
                        <Button type="submit">Calculer et Vérifier</Button>
                        </DialogFooter>
                    </form>
                </Form>
            )
    }
  }


  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Lancer la paie pour {employee.name}</DialogTitle>
          {step === 'form' && <DialogDescription>
            Entrez les heures travaillées pour la période.
          </DialogDescription>}
        </DialogHeader>
        {renderContent()}
      </DialogContent>
    </Dialog>
  );
}
