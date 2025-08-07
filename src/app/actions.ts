'use server';

import { conformityAssistant, type ConformityAssistantInput } from '@/ai/flows/conformity-assistant';

interface RunPayrollInput {
    employeeName: string;
    hourlyRate: number;
    hoursWorked: number;
}

export async function runPayrollWithComplianceCheck(input: RunPayrollInput) {
  try {
    const grossPay = input.hourlyRate * input.hoursWorked;
    
    // Mock deductions and taxes for demonstration
    const deductions = [
        { type: 'Mutuelle', amount: 50 },
        { type: 'Tickets Restaurant', amount: input.hoursWorked > 100 ? 90 : 0 }
    ].filter(d => d.amount > 0);

    // Simple progressive tax mock
    let taxRate = 0.10;
    if (grossPay > 4000) taxRate = 0.20;
    if (grossPay > 2500) taxRate = 0.15;
    const taxes = [{ type: 'Impôt sur le revenu', amount: grossPay * taxRate }];

    const totalDeductions = deductions.reduce((sum, d) => sum + d.amount, 0);
    const totalTaxes = taxes.reduce((sum, t) => sum + t.amount, 0);
    const netPay = grossPay - totalDeductions - totalTaxes;

    const aiInput: ConformityAssistantInput = {
      employeeName: input.employeeName,
      hourlyRate: input.hourlyRate,
      hoursWorked: input.hoursWorked,
      grossPay,
      deductions,
      taxes,
    };

    const result = await conformityAssistant(aiInput);

    return {
      success: true,
      data: {
        grossPay,
        deductions,
        taxes,
        netPay,
        complianceIssues: result.complianceIssues,
      },
    };
  } catch (error) {
    console.error('Error running payroll:', error);
    return {
      success: false,
      error: 'Une erreur est survenue lors du calcul de la paie.',
    };
  }
}
