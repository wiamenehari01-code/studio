import { SidebarTrigger } from '@/components/ui/sidebar';

interface AppHeaderProps {
  title: string;
  children?: React.ReactNode;
}

export function AppHeader({ title, children }: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between p-4 border-b bg-card">
        <div className="flex items-center gap-4">
            <SidebarTrigger className="md:hidden"/>
            <h1 className="text-2xl font-bold text-foreground">{title}</h1>
        </div>
      {children && <div>{children}</div>}
    </header>
  );
}
