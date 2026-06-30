import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Zap, Lock, TrendingDown, Lightbulb } from 'lucide-react';
import type { ProjectAnalysis } from '@/types/project';

interface Props {
  data: ProjectAnalysis['analysis'];
}

export function AnalysisPanel({ data }: Props) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ListCard
          icon={<Target className="h-4 w-4 text-blue-400" />}
          title="Objetivos de negocio"
          items={data.business_goals}
          itemColor="text-foreground"
        />
        <ListCard
          icon={<Zap className="h-4 w-4 text-yellow-400" />}
          title="Desafíos técnicos"
          items={data.technical_challenges}
          itemColor="text-yellow-300"
        />
        <ListCard
          icon={<Lock className="h-4 w-4 text-orange-400" />}
          title="Restricciones del sistema"
          items={data.system_constraints}
          itemColor="text-foreground"
        />
        <ListCard
          icon={<TrendingDown className="h-4 w-4 text-red-400" />}
          title="Riesgos de escalabilidad"
          items={data.scalability_risks}
          itemColor="text-red-300"
        />
      </div>

      {data.recommended_architecture && (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <Lightbulb className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-primary mb-1">
                  Arquitectura recomendada
                </p>
                <p className="text-sm leading-relaxed">
          {Array.isArray(data.recommended_architecture)
            ? data.recommended_architecture.join(' ')
            : data.recommended_architecture}
        </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function ListCard({
  icon,
  title,
  items,
  itemColor,
}: {
  icon: React.ReactNode;
  title: string;
  items?: string[] | null;
  itemColor: string;
}) {
  if (!items?.length) return null;
  return (
    <Card>
      <CardHeader className="pb-2 pt-4 px-4">
        <CardTitle className="text-sm flex items-center gap-2">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        <ul className="space-y-2">
          {items.map((item, i) => (
            <li key={i} className={`text-xs leading-relaxed flex gap-2 ${itemColor}`}>
              <span className="text-muted-foreground mt-0.5">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
