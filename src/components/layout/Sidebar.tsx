import { NavLink } from 'react-router-dom';
import { PlusCircle, History, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUiStore } from '@/stores/uiStore';

const navItems = [
  { to: '/', icon: PlusCircle, label: 'Nuevo análisis' },
  { to: '/history', icon: History, label: 'Historial' },
  { to: '/settings', icon: Settings, label: 'Configuración' },
];

export function Sidebar() {
  const { sidebarOpen } = useUiStore();

  return (
    <aside
      className={cn(
        'border-r border-border bg-card flex flex-col transition-all duration-200 shrink-0',
        sidebarOpen ? 'w-52' : 'w-0 overflow-hidden',
      )}
    >
      <nav className="flex flex-col gap-1 p-3 pt-4">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="truncate">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
