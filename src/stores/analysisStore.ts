import { create } from 'zustand';
import { toast } from 'sonner';
import type { ProjectAnalysis, GraphNodeEvent, NodeState } from '@/types/project';
import { streamAnalysis } from '@/api/stream';
import { analyzeProject } from '@/api/analyze';
import { getProject } from '@/api/history';

type AnalysisStatus = 'idle' | 'streaming' | 'completed' | 'error';

interface AnalysisStore {
  status: AnalysisStatus;
  idea: string;
  graphNodes: Record<string, NodeState>;
  partialResult: Partial<ProjectAnalysis>;
  finalResult: ProjectAnalysis | null;
  error: string | null;
  cancelStream: (() => void) | null;

  startAnalysis: (idea: string) => void;
  onNodeEvent: (event: GraphNodeEvent) => void;
  setFinalResult: (result: ProjectAnalysis) => void;
  setError: (error: string) => void;
  reset: () => void;
}

const initialState = {
  status: 'idle' as AnalysisStatus,
  idea: '',
  graphNodes: {},
  partialResult: {},
  finalResult: null,
  error: null,
  cancelStream: null,
};

export const useAnalysisStore = create<AnalysisStore>((set, get) => ({
  ...initialState,

  startAnalysis(idea) {
    const { cancelStream } = get();
    if (cancelStream) cancelStream();

    set({ ...initialState, idea, status: 'streaming' });

    const cancel = streamAnalysis(
      idea,
      (event) => get().onNodeEvent(event),
      (err) => {
        toast.error('Error en el análisis', { description: err.message });
        get().setError(err.message);
      },
      async (projectId?: string) => {
        try {
          const result = projectId
            ? await getProject(projectId)
            : await analyzeProject(idea);
          get().setFinalResult(result);
        } catch (e) {
          const { partialResult } = get();
          if (partialResult.complexity && partialResult.resources) {
            get().setFinalResult(partialResult as ProjectAnalysis);
          } else {
            const msg = e instanceof Error ? e.message : 'Failed to fetch result';
            toast.error('No se pudo obtener el resultado', { description: msg });
            get().setError(msg);
          }
        }
      },
    );

    set({ cancelStream: cancel });
  },

  onNodeEvent(event) {
    if (event.status === 'error') {
      toast.error(`Error en nodo: ${event.node}`, {
        description: event.error ?? 'El nodo falló durante el análisis',
      });
    }

    set((state) => {
      const node = state.graphNodes[event.node] ?? { status: 'idle' };
      // Normalize project_type casing from SSE output
      const output = event.output
        ? {
            ...event.output,
            ...(event.output.project_type
              ? { project_type: event.output.project_type.toUpperCase() as import('@/types/project').ProjectType }
              : {}),
          }
        : event.output;
      const updatedNode: NodeState = {
        ...node,
        status: event.status,
        elapsed_ms: event.elapsed_ms,
        output,
      };

      const partialResult = output
        ? { ...state.partialResult, ...output }
        : state.partialResult;

      return {
        graphNodes: { ...state.graphNodes, [event.node]: updatedNode },
        partialResult,
      };
    });
  },

  setFinalResult(result) {
    toast.success('Análisis completado', {
      description: `Proyecto ${result.project_type} · Complejidad ${result.complexity?.overall_score ?? '—'}/10`,
    });
    set({ status: 'completed', finalResult: result, cancelStream: null });
  },

  setError(error) {
    set({ status: 'error', error, cancelStream: null });
  },

  reset() {
    const { cancelStream } = get();
    if (cancelStream) cancelStream();
    set(initialState);
  },
}));
