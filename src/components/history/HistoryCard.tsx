import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Clock, DollarSign, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ProjectSummary } from '@/types/project';

const TYPE_COLORS: Record<string, string> = {
  AI: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  BACKEND: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  FRONTEND: 'bg-green-500/20 text-green-400 border-green-500/30',
  MOBILE: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  DESKTOP: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

function timeAgo(isoDate: string) {
  const diff = Date.now() - new Date(isoDate).getTime();
  const mins = Math.floor(diff / 60_000);
  if (mins < 60) return `hace ${mins} min`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `hace ${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `hace ${days} día${days !== 1 ? 's' : ''}`;
}

interface Props {
  project: ProjectSummary;
}

export function HistoryCard({ project }: Props) {
  const typeColor = TYPE_COLORS[project.project_type] ?? TYPE_COLORS.BACKEND;

  return (
    <Card className="hover:border-primary/40 transition-colors group">
      <CardContent className="pt-4 pb-4 px-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className={cn('text-xs', typeColor)}>{project.project_type}</Badge>
            {project.created_at && (
              <span className="text-xs text-muted-foreground">{timeAgo(project.created_at)}</span>
            )}
          </div>
        </div>

        <p className="text-sm leading-relaxed line-clamp-2 text-foreground/80">
          {project.idea}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            {project.complexity_overall != null && (
              <span className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                {project.complexity_overall}/10
              </span>
            )}
            {project.estimated_duration_months !== undefined && (
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {project.estimated_duration_months}m
              </span>
            )}
            {project.total_estimated_cost_usd !== undefined && (
              <span className="flex items-center gap-1">
                <DollarSign className="h-3 w-3" />
                ${(project.total_estimated_cost_usd / 1000).toFixed(0)}k
              </span>
            )}
          </div>
          <Link
            to={`/history/${project.id}`}
            className="flex items-center gap-1 text-xs text-primary hover:underline group-hover:gap-2 transition-all"
          >
            Ver <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
