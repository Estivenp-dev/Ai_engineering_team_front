import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Users, Clock, DollarSign, TrendingUp } from 'lucide-react';
import { formatCost } from '@/lib/utils';
import type { ProjectAnalysis } from '@/types/project';

const TYPE_COLORS: Record<string, string> = {
  AI: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  BACKEND: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  FRONTEND: 'bg-green-500/20 text-green-400 border-green-500/30',
  MOBILE: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  DESKTOP: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

function complexityLabel(score: number) {
  if (score <= 3) return { label: 'BAJA', color: 'text-green-400' };
  if (score <= 6) return { label: 'MEDIA', color: 'text-yellow-400' };
  return { label: 'ALTA', color: 'text-red-400' };
}

interface Props {
  data: ProjectAnalysis;
  elapsedSeconds?: number;
}

export function ProjectOverview({ data, elapsedSeconds }: Props) {
  const { label: cLabel, color: cColor } = complexityLabel(
    data.complexity?.overall_score ?? 0,
  );
  const teamSize = data.resources?.team?.reduce((s, m) => s + m.quantity, 0) ?? 0;
  const typeColor = TYPE_COLORS[data.project_type] ?? TYPE_COLORS.BACKEND;

  return (
    <Card>
      <CardContent className="pt-5 space-y-4">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Badge className={typeColor}>{data.project_type}</Badge>
              {elapsedSeconds !== undefined && (
                <span className="text-xs text-muted-foreground">
                  Completado en {elapsedSeconds}s
                </span>
              )}
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
              {data.analysis?.project_summary}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {data.complexity?.overall_score !== undefined && (
            <MetricCard
              icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
              label="Complejidad"
              value={
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`font-bold text-lg ${cColor}`}>
                      {data.complexity.overall_score}/10
                    </span>
                    <span className={`text-xs font-semibold ${cColor}`}>{cLabel}</span>
                  </div>
                  <Progress
                    value={(data.complexity.overall_score / 10) * 100}
                    className="h-1.5"
                  />
                </div>
              }
            />
          )}
          {data.resources?.estimated_duration_months !== undefined && (
            <MetricCard
              icon={<Clock className="h-4 w-4 text-muted-foreground" />}
              label="Duración"
              value={`${data.resources.estimated_duration_months} meses`}
            />
          )}
          {data.resources?.total_estimated_cost_usd != null && (
            <MetricCard
              icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
              label="Presupuesto"
              value={formatCost(data.resources.total_estimated_cost_usd)}
            />
          )}
          {teamSize > 0 && (
            <MetricCard
              icon={<Users className="h-4 w-4 text-muted-foreground" />}
              label="Equipo"
              value={`${teamSize} personas`}
            />
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function MetricCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-muted/30 p-3 space-y-1.5">
      <div className="flex items-center gap-1.5">
        {icon}
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      {typeof value === 'string' ? (
        <p className="font-semibold text-sm">{value}</p>
      ) : (
        value
      )}
    </div>
  );
}
