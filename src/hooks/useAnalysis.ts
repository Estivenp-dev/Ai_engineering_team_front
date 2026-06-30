import { useAnalysisStore } from '@/stores/analysisStore';

export function useAnalysis() {
  const store = useAnalysisStore();
  return {
    status: store.status,
    idea: store.idea,
    graphNodes: store.graphNodes,
    partialResult: store.partialResult,
    finalResult: store.finalResult,
    error: store.error,
    submit: store.startAnalysis,
    reset: store.reset,
  };
}
