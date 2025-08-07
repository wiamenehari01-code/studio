// use server'

/**
 * @fileOverview AI Compliance Assistant for identifying potential payroll errors or omissions.
 *
 * - conformityAssistant - A function that analyzes payroll data and identifies potential compliance issues.
 * - ConformityAssistantInput - The input type for the conformityAssistant function, representing payroll data.
 * - ConformityAssistantOutput - The return type for the conformityAssistant function, listing potential compliance issues.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConformityAssistantInputSchema = z.object({
  employeeName: z.string().describe('The name of the employee.'),
  hourlyRate: z.number().describe('The hourly rate of the employee.'),
  hoursWorked: z.number().describe('The number of hours worked by the employee.'),
  grossPay: z.number().describe('The calculated gross pay for the employee.'),
  deductions: z
    .array(z.object({type: z.string(), amount: z.number()}))
    .describe('A list of deductions applied to the employee payroll.'),
  taxes: z
    .array(z.object({type: z.string(), amount: z.number()}))
    .describe('A list of taxes applied to the employee payroll.'),
});
export type ConformityAssistantInput = z.infer<typeof ConformityAssistantInputSchema>;

const ConformityAssistantOutputSchema = z.object({
  complianceIssues:
    z.array(z.string()).describe('A list of potential compliance issues identified in the payroll data.'),
});
export type ConformityAssistantOutput = z.infer<typeof ConformityAssistantOutputSchema>;

export async function conformityAssistant(input: ConformityAssistantInput): Promise<ConformityAssistantOutput> {
  return conformityAssistantFlow(input);
}

const conformityAssistantPrompt = ai.definePrompt({
  name: 'conformityAssistantPrompt',
  input: {schema: ConformityAssistantInputSchema},
  output: {schema: ConformityAssistantOutputSchema},
  prompt: `You are an AI compliance assistant specializing in identifying potential errors or omissions in payroll data.

  Analyze the provided payroll data and identify any potential compliance issues related to:
  - Minimum wage laws
  - Overtime regulations
  - Accuracy of tax calculations
  - Appropriateness of deductions
  - Any other relevant payroll compliance regulations.

  Provide a list of compliance issues in the output. If everything is fine, the list should be empty.

  Payroll Data:
  Employee Name: {{{employeeName}}}
  Hourly Rate: {{{hourlyRate}}}
  Hours Worked: {{{hoursWorked}}}
  Gross Pay: {{{grossPay}}}
  Deductions: {{#each deductions}}{{{type}}}: {{{amount}}} {{/each}}
  Taxes: {{#each taxes}}{{{type}}}: {{{amount}}} {{/each}}`,
});

const conformityAssistantFlow = ai.defineFlow(
  {
    name: 'conformityAssistantFlow',
    inputSchema: ConformityAssistantInputSchema,
    outputSchema: ConformityAssistantOutputSchema,
  },
  async input => {
    const {output} = await conformityAssistantPrompt(input);
    return output!;
  }
);
