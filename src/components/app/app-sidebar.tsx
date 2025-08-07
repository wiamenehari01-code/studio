'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Users, Building2 } from 'lucide-react';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
            <div className="p-2 rounded-lg bg-primary/20 text-primary">
                <Building2 className="h-6 w-6" />
            </div>
            <span className="text-xl font-semibold">Gérez Facile</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/dashboard" legacyBehavior passHref>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith('/dashboard') || pathname.startsWith('/employees')}
                tooltip={{children: 'Employés'}}
              >
                <a>
                    <Users />
                    <span>Employés</span>
                </a>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
