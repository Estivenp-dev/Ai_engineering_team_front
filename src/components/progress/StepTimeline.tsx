import { CheckCircle2, Circle, Loader2, XCircle, MinusCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { GRAPH_NODES, ARCHITECTURE_NODES } from '@/types/project';
import type { NodeState } from '@/types/project';

const NODE_LABELS: Record<string, string> = {
  classify_project: 'Clasificar proyecto',
  retrieve_memories: 'Recuperar memoria',
  analyze_requirements: 'Analizar requerimientos',
  route_architecture: 'Routing condicional',
  ai_architecture: 'Arquitectura AI/ML',
  backend_architecture: 'Arquitectura Backend',
  frontend_architecture: 'Arquitectura Frontend',
  mobile_architecture: 'Arquitectura Mobile',
  desktop_architecture: 'Arquitectura Desktop',
  generate_tasks: 'Generar tareas',
  analyze_complexity: 'Analizar complejidad',
  plan_resources: 'Planificar recursos',
  store_memory: 'Guardar en memoria',
};

interface Props {
  graphNodes: Record<string, NodeState>;
}

export function StepTimeline({ graphNodes }: Props) {
  const completedCount = GRAPH_NODES.filter(
    (n) => graphNodes[n]?.status === 'completed',
  ).length;
  const progressPct = Math.round((completedCount / GRAPH_NODES.length) * 100);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-muted-foreground">
          {completedCount} / {GRAPH_NODES.length} nodos completados
        </span>
        <span className="text-xs font-medium">{progressPct}%</span>
      </div>
      <Progress value={progressPct} className="h-2 mb-4" />

      <div className="space-y-2">
        {GRAPH_NODES.map((node) => {
          const state = graphNodes[node];
          const status = state?.status ?? 'idle';
          const isArchNode = ARCHITECTURE_NODES.includes(node as typeof ARCHITECTURE_NODES[number]);
          const isSkipped = status === 'idle' && isArchNode &&
            ARCHITECTURE_NODES.some((n) => graphNodes[n]?.status === 'completed' && n !== node);

          return (
            <div
              key={node}
              className={cn(
                'flex items-center gap-3 py-2 px-3 rounded-md text-sm',
                status === 'running' && 'bg-blue-500/10',
                status === 'completed' && 'bg-green-500/5',
                status === 'error' && 'bg-destructive/10',
                isSkipped && 'opacity-40',
              )}
            >
              <StatusIcon status={isSkipped ? 'skipped' : status} />
              <div className="flex-1 min-w-0">
                <span className={cn(
                  'truncate',
                  status === 'completed' && 'text-green-400',
                  status === 'running' && 'text-blue-400 font-medium',
                  status === 'error' && 'text-destructive',
                  (status === 'idle' || isSkipped) && 'text-muted-foreground',
                )}>
                  {NODE_LABELS[node] ?? node}
                </span>
              </div>
              {state?.elapsed_ms !== undefined && (
                <span className="text-xs text-muted-foreground tabular-nums shrink-0">
                  {(state.elapsed_ms / 1000).toFixed(1)}s
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatusIcon({ status }: { status: string }) {
  const cls = 'h-4 w-4 shrink-0';
  switch (status) {
    case 'completed': return <CheckCircle2 className={cn(cls, 'text-green-500')} />;
    case 'running': return <Loader2 className={cn(cls, 'text-blue-500 animate-spin')} />;
    case 'error': return <XCircle className={cn(cls, 'text-destructive')} />;
    case 'skipped': return <MinusCircle className={cn(cls, 'text-muted-foreground')} />;
    default: return <Circle className={cn(cls, 'text-muted-foreground/40')} />;
  }
}
