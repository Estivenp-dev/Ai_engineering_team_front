import {
  ReactFlow,
  Background,
  type Node,
  type Edge,
  type NodeProps,
  Handle,
  Position,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CheckCircle2, Loader2, XCircle, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { NodeState } from '@/types/project';
import { ARCHITECTURE_NODES } from '@/types/project';

const NODE_LABELS: Record<string, string> = {
  classify_project: 'Classify',
  retrieve_memories: 'Memories',
  analyze_requirements: 'Analyze Req.',
  route_architecture: 'Route',
  ai_architecture: 'AI Arch',
  backend_architecture: 'Backend',
  frontend_architecture: 'Frontend',
  mobile_architecture: 'Mobile',
  desktop_architecture: 'Desktop',
  generate_tasks: 'Tasks',
  analyze_complexity: 'Complexity',
  plan_resources: 'Resources',
  store_memory: 'Memory',
};

function getNodeStyle(status: string, isSkipped: boolean) {
  if (isSkipped) return 'border-border bg-muted/20 text-muted-foreground opacity-40';
  switch (status) {
    case 'running': return 'border-blue-500 bg-blue-500/10 text-blue-400 animate-pulse';
    case 'completed': return 'border-green-500 bg-green-500/10 text-green-400';
    case 'error': return 'border-destructive bg-destructive/10 text-destructive';
    default: return 'border-border bg-card text-muted-foreground';
  }
}

function GraphNode({ data }: NodeProps) {
  const d = data as { label: string; status: string; elapsed_ms?: number; isSkipped: boolean };
  const style = getNodeStyle(d.status, d.isSkipped);

  return (
    <div className={cn('px-3 py-2 rounded-lg border text-xs min-w-24 text-center', style)}>
      <Handle type="target" position={Position.Left} className="!bg-border" />
      <div className="flex items-center justify-center gap-1.5 mb-0.5">
        <StatusDot status={d.isSkipped ? 'skipped' : d.status} />
        <span className="font-medium truncate">{d.label}</span>
      </div>
      {d.elapsed_ms !== undefined && (
        <span className="text-[10px] opacity-70 tabular-nums">{(d.elapsed_ms / 1000).toFixed(1)}s</span>
      )}
      <Handle type="source" position={Position.Right} className="!bg-border" />
    </div>
  );
}

function StatusDot({ status }: { status: string }) {
  const cls = 'h-3 w-3';
  switch (status) {
    case 'completed': return <CheckCircle2 className={cn(cls, 'text-green-500')} />;
    case 'running': return <Loader2 className={cn(cls, 'animate-spin')} />;
    case 'error': return <XCircle className={cn(cls, 'text-destructive')} />;
    default: return <Circle className={cn(cls, 'text-muted-foreground/40')} />;
  }
}

const nodeTypes = { graphNode: GraphNode };

interface Props {
  graphNodes: Record<string, NodeState>;
}

export function GraphProgress({ graphNodes }: Props) {
  const activeArchNode = ARCHITECTURE_NODES.find(
    (n) => graphNodes[n]?.status === 'completed' || graphNodes[n]?.status === 'running',
  );

  function buildNodeData(id: string): Node {
    const state = graphNodes[id];
    const status = state?.status ?? 'idle';
    const isSkipped =
      ARCHITECTURE_NODES.includes(id as typeof ARCHITECTURE_NODES[number]) &&
      activeArchNode !== undefined &&
      activeArchNode !== id;

    return {
      id,
      type: 'graphNode',
      data: {
        label: NODE_LABELS[id] ?? id,
        status,
        elapsed_ms: state?.elapsed_ms,
        isSkipped,
      },
      position: { x: 0, y: 0 }, // overridden below
    };
  }

  // Manual layout positions
  // classify_project and retrieve_memories fan-out from START in parallel (same x, different y)
  const nodes: Node[] = [
    { ...buildNodeData('classify_project'), position: { x: 0, y: 0 } },
    { ...buildNodeData('retrieve_memories'), position: { x: 0, y: 240 } },
    { ...buildNodeData('analyze_requirements'), position: { x: 200, y: 120 } },
    { ...buildNodeData('route_architecture'), position: { x: 420, y: 120 } },
    { ...buildNodeData('ai_architecture'), position: { x: 640, y: 0 } },
    { ...buildNodeData('backend_architecture'), position: { x: 640, y: 60 } },
    { ...buildNodeData('frontend_architecture'), position: { x: 640, y: 120 } },
    { ...buildNodeData('mobile_architecture'), position: { x: 640, y: 180 } },
    { ...buildNodeData('desktop_architecture'), position: { x: 640, y: 240 } },
    { ...buildNodeData('generate_tasks'), position: { x: 860, y: 120 } },
    { ...buildNodeData('analyze_complexity'), position: { x: 1060, y: 120 } },
    { ...buildNodeData('plan_resources'), position: { x: 1260, y: 120 } },
    { ...buildNodeData('store_memory'), position: { x: 1460, y: 120 } },
  ];

  const edges: Edge[] = [
    { id: 'e1', source: 'classify_project', target: 'analyze_requirements' },
    { id: 'e2', source: 'retrieve_memories', target: 'analyze_requirements' },
    { id: 'e3', source: 'analyze_requirements', target: 'route_architecture' },
    { id: 'e4a', source: 'route_architecture', target: 'ai_architecture' },
    { id: 'e4b', source: 'route_architecture', target: 'backend_architecture' },
    { id: 'e4c', source: 'route_architecture', target: 'frontend_architecture' },
    { id: 'e4d', source: 'route_architecture', target: 'mobile_architecture' },
    { id: 'e4e', source: 'route_architecture', target: 'desktop_architecture' },
    { id: 'e5a', source: 'ai_architecture', target: 'generate_tasks' },
    { id: 'e5b', source: 'backend_architecture', target: 'generate_tasks' },
    { id: 'e5c', source: 'frontend_architecture', target: 'generate_tasks' },
    { id: 'e5d', source: 'mobile_architecture', target: 'generate_tasks' },
    { id: 'e5e', source: 'desktop_architecture', target: 'generate_tasks' },
    { id: 'e6', source: 'generate_tasks', target: 'analyze_complexity' },
    { id: 'e7', source: 'analyze_complexity', target: 'plan_resources' },
    { id: 'e8', source: 'plan_resources', target: 'store_memory' },
  ];

  return (
    <div className="h-72 w-full rounded-xl border border-border overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        panOnDrag
        zoomOnScroll={false}
        colorMode="dark"
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={20} size={1} className="opacity-20" />
      </ReactFlow>
    </div>
  );
}
