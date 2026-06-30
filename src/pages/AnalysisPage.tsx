import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { GraphProgress } from '@/components/progress/GraphProgress';
import { StepTimeline } from '@/components/progress/StepTimeline';
import { ResultsDashboard } from '@/components/results/ResultsDashboard';
import { useAnalysis } from '@/hooks/useAnalysis';

export function AnalysisPage() {
  const { status, idea, graphNodes, partialResult, finalResult, error, reset } = useAnalysis();
  const navigate = useNavigate();
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    if (status === 'idle') {
      navigate('/');
    }
  }, [status, navigate]);

  useEffect(() => {
    if (status === 'streaming') {
      startTimeRef.current = Date.now();
    }
  }, [status]);

  const elapsedSeconds =
    status === 'completed'
      ? Math.round((Date.now() - startTimeRef.current) / 1000)
      : undefined;

  const displayData = finalResult ?? partialResult;
  const hasAnyData = Object.keys(displayData).length > 0;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">
          {status === 'streaming' && 'Analizando proyecto…'}
          {status === 'completed' && 'Análisis completado'}
          {status === 'error' && 'Error en el análisis'}
        </h2>
        {idea && (
          <p className="text-sm text-muted-foreground line-clamp-2 max-w-3xl">{idea}</p>
        )}
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="flex items-center justify-between">
            <span>{error}</span>
            <Button
              variant="outline"
              size="sm"
              className="ml-4 gap-1.5 shrink-0"
              onClick={() => { reset(); navigate('/'); }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reintentar
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {(status === 'streaming' || status === 'completed') && (
        <>
          <div className="hidden md:block">
            <GraphProgress graphNodes={graphNodes} />
          </div>
          <div className="md:hidden">
            <StepTimeline graphNodes={graphNodes} />
          </div>
        </>
      )}

      {hasAnyData && (
        <ResultsDashboard
          data={displayData}
          isFinal={status === 'completed'}
          elapsedSeconds={elapsedSeconds}
        />
      )}

      {status === 'completed' && (
        <div className="flex justify-end">
          <Button variant="outline" size="sm" onClick={() => { reset(); navigate('/'); }}>
            Nuevo análisis
          </Button>
        </div>
      )}
    </div>
  );
}
