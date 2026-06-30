import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Search } from 'lucide-react';
import { HistoryCard } from '@/components/history/HistoryCard';
import { ResultsDashboard } from '@/components/results/ResultsDashboard';
import { useHistory, useProjectDetail } from '@/hooks/useHistory';
import type { ProjectType } from '@/types/project';

const PROJECT_TYPES: ProjectType[] = ['AI', 'BACKEND', 'FRONTEND', 'MOBILE', 'DESKTOP'];

export function HistoryPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<ProjectType | 'all'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'complexity'>('date');
  const { data: projects, isLoading, error } = useHistory();

  const filtered = (projects ?? [])
    .filter(
      (p) =>
        (typeFilter === 'all' || p.project_type === typeFilter) &&
        p.idea.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      if (sortBy === 'complexity') {
        return (b.complexity_overall ?? 0) - (a.complexity_overall ?? 0);
      }
      return new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime();
    });

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">Historial de proyectos</h2>
        <p className="text-sm text-muted-foreground">
          {projects?.length ?? 0} proyectos analizados
        </p>
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar proyectos…"
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex gap-1">
          <Button
            size="sm"
            variant={typeFilter === 'all' ? 'default' : 'outline'}
            className="h-9 text-xs"
            onClick={() => setTypeFilter('all')}
          >
            Todos
          </Button>
          {PROJECT_TYPES.map((t) => (
            <Button
              key={t}
              size="sm"
              variant={typeFilter === t ? 'secondary' : 'outline'}
              className="h-9 text-xs"
              onClick={() => setTypeFilter(t)}
            >
              {t}
            </Button>
          ))}
        </div>

        <div className="flex gap-1 ml-auto">
          <Button
            size="sm"
            variant={sortBy === 'date' ? 'default' : 'ghost'}
            className="h-9 text-xs"
            onClick={() => setSortBy('date')}
          >
            Fecha
          </Button>
          <Button
            size="sm"
            variant={sortBy === 'complexity' ? 'default' : 'ghost'}
            className="h-9 text-xs"
            onClick={() => setSortBy('complexity')}
          >
            Complejidad
          </Button>
        </div>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>No se pudo cargar el historial: {error.message}</AlertDescription>
        </Alert>
      )}

      {!isLoading && !error && (projects ?? []).length === 0 && (
        <div className="flex flex-col items-center gap-4 py-16 text-muted-foreground">
          <p className="text-sm">No hay proyectos analizados aún.</p>
          <Button asChild variant="outline" size="sm">
            <Link to="/">Analizar mi primer proyecto</Link>
          </Button>
        </div>
      )}

      {!isLoading && !error && (projects ?? []).length > 0 && filtered.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-16">
          No hay proyectos que coincidan con los filtros.
        </p>
      )}

      {!isLoading && filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((p) => (
            <HistoryCard key={p.id} project={p} />
          ))}
        </div>
      )}
    </div>
  );
}

export function HistoryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useProjectDetail(id);

  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-32 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>No se pudo cargar el proyecto.</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">Detalle del proyecto</h2>
        <p className="text-sm text-muted-foreground line-clamp-2 max-w-3xl">{data.idea}</p>
      </div>
      <ResultsDashboard data={data} isFinal />
    </div>
  );
}
