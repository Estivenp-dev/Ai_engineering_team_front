import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { ComplexityResponse } from '@/types/project';

const DIMENSIONS = [
  { key: 'backend', label: 'Backend' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'database', label: 'Database' },
  { key: 'devops', label: 'DevOps' },
  { key: 'integrations', label: 'Integrations' },
  { key: 'security', label: 'Security' },
  { key: 'scalability', label: 'Scalability' },
  { key: 'ai', label: 'AI/ML' },
  { key: 'architecture_complexity', label: 'Architecture' },
] as const;

function complexityMeta(score: number) {
  if (score <= 3) return { label: 'BAJA', color: 'text-green-400', bar: 'bg-green-500' };
  if (score <= 6) return { label: 'MEDIA', color: 'text-yellow-400', bar: 'bg-yellow-500' };
  return { label: 'ALTA', color: 'text-red-400', bar: 'bg-red-500' };
}

interface Props {
  data: ComplexityResponse;
}

export function ComplexityPanel({ data }: Props) {
  const overall = data.overall_score ?? 0;
  const { label: oLabel, color: oColor } = complexityMeta(overall);

  const radarData = DIMENSIONS.map(({ key, label }) => ({
    dimension: label,
    score: (data[key as keyof ComplexityResponse] as { score: number })?.score ?? 0,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-1">
        <span className={cn('text-6xl font-bold tabular-nums', oColor)}>
          {overall}
          <span className="text-2xl text-muted-foreground">/10</span>
        </span>
        <span className={cn('text-sm font-semibold tracking-widest', oColor)}>
          COMPLEJIDAD {oLabel}
        </span>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData}>
            <PolarGrid stroke="rgba(255,255,255,0.1)" />
            <PolarAngleAxis
              dataKey="dimension"
              tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }}
            />
            <Radar
              name="Complexity"
              dataKey="score"
              stroke="#6366f1"
              fill="#6366f1"
              fillOpacity={0.25}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {DIMENSIONS.map(({ key, label }) => {
          const dim = data[key as keyof ComplexityResponse] as { score: number; complexity: string };
          if (!dim) return null;
          const { label: dLabel, color: dColor } = complexityMeta(dim.score);
          return (
            <Card key={key} className="overflow-hidden">
              <CardContent className="pt-3 pb-3 px-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">{label}</span>
                  <span className={cn('text-xs font-semibold', dColor)}>{dLabel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={cn('text-lg font-bold tabular-nums', dColor)}>
                    {dim.score}
                  </span>
                  <span className="text-xs text-muted-foreground">/10</span>
                </div>
                <Progress value={(dim.score / 10) * 100} className="h-1" />
              </CardContent>
            </Card>
          );
        })}
      </div>

      {data.risk_assessment && (
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm">Evaluación de riesgos</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 space-y-3">
            {[
              { label: 'Riesgo técnico', value: data.risk_assessment.technical_risk_score },
              { label: 'Riesgo de entrega', value: data.risk_assessment.delivery_risk_score },
              { label: 'Incertidumbre', value: data.risk_assessment.uncertainty_score },
            ].map(({ label, value }) => {
              const pct = Math.round((value / 10) * 100);
              const { color } = complexityMeta(value);
              return (
                <div key={label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{label}</span>
                    <span className={cn('font-medium', color)}>{value}/10</span>
                  </div>
                  <Progress value={pct} className="h-1.5" />
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {data.key_complexity_drivers?.length > 0 && (
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm">Factores clave de complejidad</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <ul className="space-y-1.5">
              {data.key_complexity_drivers.map((driver, i) => (
                <li key={i} className="text-xs text-muted-foreground flex gap-2">
                  <span className="text-primary">•</span>
                  {driver}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
