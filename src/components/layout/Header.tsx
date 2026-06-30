import { Moon, Sun, PanelLeftClose, PanelLeftOpen, BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUiStore } from '@/stores/uiStore';
import { useAnalysisStore } from '@/stores/analysisStore';
import { Progress } from '@/components/ui/progress';
import { GRAPH_NODES } from '@/types/project';

export function Header() {
  const { theme, toggleTheme, toggleSidebar, sidebarOpen } = useUiStore();
  const { status, graphNodes } = useAnalysisStore();

  const completedCount = GRAPH_NODES.filter(
    (n) => graphNodes[n]?.status === 'completed',
  ).length;
  const progressPct = Math.round((completedCount / GRAPH_NODES.length) * 100);
  const isStreaming = status === 'streaming';

  return (
    <header className="border-b border-border bg-card px-4 h-14 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={toggleSidebar} className="h-8 w-8">
          {sidebarOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
        </Button>
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-5 w-5 text-primary" />
          <span className="font-semibold text-sm">AI Engineering Team</span>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-1 max-w-sm mx-8">
        {isStreaming && (
          <div className="flex items-center gap-2 flex-1">
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              Analizando… {completedCount}/{GRAPH_NODES.length}
            </span>
            <Progress value={progressPct} className="h-1.5 flex-1" />
          </div>
        )}
      </div>

      <Button variant="ghost" size="icon" onClick={toggleTheme} className="h-8 w-8">
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>
    </header>
  );
}
