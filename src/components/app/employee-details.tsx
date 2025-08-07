import type { Employee } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatDate } from '@/lib/utils';
import { User, Mail, Phone, Home, Euro, Calendar } from 'lucide-react';

interface EmployeeDetailsProps {
  employee: Employee;
}

export function EmployeeDetails({ employee }: EmployeeDetailsProps) {
  const details = [
    { icon: Mail, label: "Email", value: employee.email },
    { icon: Phone, label: "Téléphone", value: employee.phone },
    { icon: Home, label: "Adresse", value: employee.address },
    { icon: Euro, label: "Taux Horaire", value: formatCurrency(employee.hourlyRate) },
    { icon: Calendar, label: "Date d'arrivée", value: formatDate(employee.createdAt) },
  ]
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>
            <div className='flex items-center gap-2'>
                <User />
                Informations sur l'employé
            </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            {details.map(detail => (
                <div key={detail.label} className="flex items-start gap-3">
                    <detail.icon className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
                    <div>
                        <dt className="font-medium text-foreground">{detail.label}</dt>
                        <dd className="text-muted-foreground">{detail.value}</dd>
                    </div>
                </div>
            ))}
        </dl>
      </CardContent>
    </Card>
  );
}
