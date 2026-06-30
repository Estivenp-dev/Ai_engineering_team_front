import { useNavigate } from 'react-router-dom';
import { BrainCircuit, Layers, GitBranch, BarChart3 } from 'lucide-react';
import { ProjectForm } from '@/components/form/ProjectForm';
import { useAnalysis } from '@/hooks/useAnalysis';

const features = [
  { icon: GitBranch, label: 'Grafo LangGraph en tiempo real' },
  { icon: Layers, label: 'Arquitectura + stack tecnológico' },
  { icon: BarChart3, label: 'Complejidad en 9 dimensiones' },
];

export function HomePage() {
  const navigate = useNavigate();
  const { submit, status } = useAnalysis();
  const isLoading = status === 'streaming';

  function handleSubmit(idea: string) {
    submit(idea);
    navigate('/analysis');
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-full px-4 py-16">
      <div className="w-full max-w-2xl space-y-10">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3 mb-2">
            <BrainCircuit className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">AI Engineering Team</h1>
          <p className="text-muted-foreground text-base leading-relaxed max-w-lg mx-auto">
            Analiza tu idea de software con agentes IA especializados. Obtén arquitectura,
            tareas, estimación de complejidad y planificación de recursos en segundos.
          </p>
          <div className="flex items-center justify-center gap-6 pt-2">
            {features.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-xs text-muted-foreground">
                <Icon className="h-3.5 w-3.5 text-primary" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <ProjectForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </div>
  );
}
