import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ChevronDown, ChevronUp, Clock, DollarSign } from 'lucide-react';
import { cn, formatCost } from '@/lib/utils';
import type { ProjectAnalysis } from '@/types/project';

const IMPACT_STYLES = {
  high: 'bg-red-500/20 text-red-400 border-red-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  low: 'bg-green-500/20 text-green-400 border-green-500/30',
};

interface Props {
  data: ProjectAnalysis['resources'];
}

export function ResourcesPanel({ data }: Props) {
  const [assumptionsOpen, setAssumptionsOpen] = useState(false);
  const [recsOpen, setRecsOpen] = useState(false);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Card className="text-center">
          <CardContent className="pt-6 pb-4">
            <Clock className="h-6 w-6 text-muted-foreground mx-auto mb-2" />
            <p className="text-3xl font-bold">{data.estimated_duration_months}</p>
            <p className="text-xs text-muted-foreground">meses de duración</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6 pb-4">
            <DollarSign className="h-6 w-6 text-muted-foreground mx-auto mb-2" />
            <p className="text-3xl font-bold">
              {formatCost(data.total_estimated_cost_usd)}
            </p>
            <p className="text-xs text-muted-foreground">USD estimado</p>
          </CardContent>
        </Card>
      </div>

      {data.team?.length > 0 && (
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm">Equipo requerido</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Rol</TableHead>
                  <TableHead className="text-xs">Seniority</TableHead>
                  <TableHead className="text-xs text-center">Cantidad</TableHead>
                  <TableHead className="text-xs text-center">Dedicación</TableHead>
                  <TableHead className="text-xs">Fase</TableHead>
                  <TableHead className="text-xs text-right">Duración</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.team.map((member, i) => (
                  <TableRow key={i}>
                    <TableCell className="text-xs font-medium">{member.role}</TableCell>
                    <TableCell className="text-xs text-muted-foreground capitalize">
                      {member.seniority}
                    </TableCell>
                    <TableCell className="text-xs text-center">{member.quantity}</TableCell>
                    <TableCell className="text-xs text-center">
                      {member.allocation_percent}%
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{member.phase}</TableCell>
                    <TableCell className="text-xs text-right text-muted-foreground">
                      {member.duration_months}m
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {data.project_risks?.length > 0 && (
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm">Riesgos del proyecto</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Riesgo</TableHead>
                  <TableHead className="text-xs text-center">Impacto</TableHead>
                  <TableHead className="text-xs">Mitigación</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.project_risks.map((risk, i) => (
                  <TableRow key={i}>
                    <TableCell className="text-xs">{risk.risk}</TableCell>
                    <TableCell className="text-xs text-center">
                      <Badge className={cn('text-xs capitalize', IMPACT_STYLES[risk.impact])}>
                        {risk.impact}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{risk.mitigation}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <CollapseCard
        title="Supuestos"
        items={data.assumptions}
        open={assumptionsOpen}
        onToggle={() => setAssumptionsOpen((v) => !v)}
      />
      <CollapseCard
        title="Recomendaciones"
        items={data.recommendations}
        open={recsOpen}
        onToggle={() => setRecsOpen((v) => !v)}
      />
    </div>
  );
}

function CollapseCard({
  title,
  items,
  open,
  onToggle,
}: {
  title: string;
  items: string[];
  open: boolean;
  onToggle: () => void;
}) {
  if (!items?.length) return null;
  return (
    <Card>
      <button
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-muted/30 transition-colors"
        onClick={onToggle}
      >
        <span className="text-sm font-medium">{title}</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{items.length} items</span>
          {open ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </button>
      {open && (
        <CardContent className="px-4 pb-4 pt-0">
          <ul className="space-y-1.5">
            {items.map((item, i) => (
              <li key={i} className="text-xs text-muted-foreground flex gap-2">
                <span className="text-primary mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
        </CardContent>
      )}
    </Card>
  );
}

