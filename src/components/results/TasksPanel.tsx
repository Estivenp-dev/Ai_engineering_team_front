import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ProjectTask } from '@/types/project';

const PRIORITY_STYLES = {
  high: 'bg-red-500/20 text-red-400 border-red-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  low: 'bg-green-500/20 text-green-400 border-green-500/30',
};

interface Props {
  tasks: ProjectTask[];
}

export function TasksPanel({ tasks }: Props) {
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  const categories = ['all', ...Array.from(new Set(tasks.map((t) => t.category)))];
  const priorities = ['all', 'high', 'medium', 'low'];

  const filtered = tasks.filter(
    (t) =>
      (filterPriority === 'all' || t.priority === filterPriority) &&
      (filterCategory === 'all' || t.category === filterCategory),
  );

  const counts = {
    high: tasks.filter((t) => t.priority === 'high').length,
    medium: tasks.filter((t) => t.priority === 'medium').length,
    low: tasks.filter((t) => t.priority === 'low').length,
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs text-muted-foreground">
          {tasks.length} tareas · {counts.high} alta · {counts.medium} media · {counts.low} baja
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="flex gap-1">
          {priorities.map((p) => (
            <Button
              key={p}
              size="sm"
              variant={filterPriority === p ? 'default' : 'outline'}
              className="h-7 text-xs capitalize"
              onClick={() => setFilterPriority(p)}
            >
              {p === 'all' ? 'Todas' : p}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          {categories.map((c) => (
            <Button
              key={c}
              size="sm"
              variant={filterCategory === c ? 'secondary' : 'ghost'}
              className="h-7 text-xs"
              onClick={() => setFilterCategory(c)}
            >
              {c === 'all' ? 'Todas categorías' : c}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map((task, i) => (
          <Card key={i} className="overflow-hidden">
            <CardContent className="p-0">
              <button
                className="w-full text-left p-4 flex items-start gap-3 hover:bg-muted/30 transition-colors"
                onClick={() => setExpandedIdx(expandedIdx === i ? null : i)}
              >
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge className={cn('text-xs', PRIORITY_STYLES[task.priority])}>
                      {task.priority}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {task.category}
                    </Badge>
                    <span className="text-sm font-medium truncate">{task.title}</span>
                  </div>
                  {expandedIdx === i && (
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {task.description}
                    </p>
                  )}
                </div>
                {expandedIdx === i ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                )}
              </button>
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-8">
            No hay tareas con los filtros seleccionados.
          </p>
        )}
      </div>
    </div>
  );
}
