import { motion, AnimatePresence } from 'framer-motion';
import { formatCost } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Download, FileText } from 'lucide-react';
import { ProjectOverview } from './ProjectOverview';
import { AnalysisPanel } from './AnalysisPanel';
import { ArchitecturePanel } from './ArchitecturePanel';
import { TasksPanel } from './TasksPanel';
import { ComplexityPanel } from './ComplexityPanel';
import { ResourcesPanel } from './ResourcesPanel';
import type { ProjectAnalysis } from '@/types/project';

const fadeIn = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3 },
};

function downloadFile(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function toMarkdown(data: ProjectAnalysis): string {
  const lines: string[] = [];
  const slug = data.idea.slice(0, 50).replace(/\s+/g, '-').toLowerCase();
  lines.push(`# Análisis: ${data.idea.slice(0, 80)}`);
  lines.push('');
  lines.push(`**Tipo:** ${data.project_type}`);
  if (data.complexity) {
    lines.push(`**Complejidad:** ${data.complexity.overall_score}/10 (${data.complexity.overall_complexity})`);
  }
  if (data.resources) {
    const cost = data.resources.total_estimated_cost_usd != null
      ? ` | **Presupuesto:** ${formatCost(data.resources.total_estimated_cost_usd)}`
      : '';
    lines.push(`**Duración:** ${data.resources.estimated_duration_months} meses${cost}`);
  }
  lines.push('');

  if (data.analysis) {
    lines.push('## Resumen');
    lines.push(data.analysis.project_summary);
    lines.push('');
    lines.push('## Objetivos de negocio');
    data.analysis.business_goals.forEach((g) => lines.push(`- ${g}`));
    lines.push('');
    lines.push('## Desafíos técnicos');
    data.analysis.technical_challenges.forEach((c) => lines.push(`- ${c}`));
    lines.push('');
  }

  if (data.architecture) {
    lines.push('## Arquitectura');
    if (data.architecture.architecture_type) {
      lines.push(`**Tipo:** ${data.architecture.architecture_type}`);
    }
    lines.push('');
    if (data.architecture.system_design) {
      lines.push(data.architecture.system_design);
      lines.push('');
    }
    lines.push('### Stack tecnológico');
    data.architecture.technology_stack.forEach((tech) => {
      lines.push(`- ${tech}`);
    });
    lines.push('');
  }

  if (data.planning?.tasks) {
    lines.push('## Tareas');
    data.planning.tasks.forEach((t) => {
      lines.push(`### [${t.priority.toUpperCase()}] ${t.title}`);
      lines.push(`_${t.category}_`);
      lines.push(t.description);
      lines.push('');
    });
  }

  void slug;
  return lines.join('\n');
}

interface Props {
  data: Partial<ProjectAnalysis>;
  isFinal?: boolean;
  elapsedSeconds?: number;
}

export function ResultsDashboard({ data, isFinal, elapsedSeconds }: Props) {
  const hasOverview = Boolean(data.project_type && data.analysis);
  const hasAnalysis = Boolean(data.analysis?.business_goals?.length);
  const hasArchitecture = Boolean(
    data.architecture?.architecture_type ||
    data.architecture?.core_components?.length ||
    data.architecture?.technology_stack?.length,
  );
  const hasTasks = Boolean(data.planning?.tasks?.length);
  const hasComplexity = Boolean(data.complexity?.overall_complexity);
  const hasResources = Boolean(
    data.resources?.team?.length ||
    data.resources?.estimated_duration_months,
  );

  function exportJSON() {
    if (!isFinal) return;
    downloadFile(JSON.stringify(data, null, 2), 'project-analysis.json', 'application/json');
  }

  function exportMarkdown() {
    if (!isFinal) return;
    downloadFile(toMarkdown(data as ProjectAnalysis), 'project-analysis.md', 'text/markdown');
  }

  return (
    <div className="space-y-4">
      {hasOverview ? (
        <AnimatePresence>
          <motion.div key="overview" {...fadeIn}>
            <ProjectOverview
              data={data as ProjectAnalysis}
              elapsedSeconds={isFinal ? elapsedSeconds : undefined}
            />
          </motion.div>
        </AnimatePresence>
      ) : (
        <OverviewSkeleton />
      )}

      {isFinal && (
        <div className="flex gap-2 justify-end">
          <Button variant="outline" size="sm" className="gap-1.5" onClick={exportJSON}>
            <Download className="h-3.5 w-3.5" />
            JSON
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5" onClick={exportMarkdown}>
            <FileText className="h-3.5 w-3.5" />
            Markdown
          </Button>
        </div>
      )}

      <Tabs defaultValue="analysis">
        <TabsList className="flex-wrap h-auto gap-1">
          <TabsTrigger value="analysis" disabled={!hasAnalysis}>
            Análisis
          </TabsTrigger>
          <TabsTrigger value="architecture" disabled={!hasArchitecture}>
            Arquitectura
          </TabsTrigger>
          <TabsTrigger value="tasks" disabled={!hasTasks}>
            Tareas {hasTasks && `(${data.planning!.tasks.length})`}
          </TabsTrigger>
          <TabsTrigger value="complexity" disabled={!hasComplexity}>
            Complejidad
          </TabsTrigger>
          <TabsTrigger value="resources" disabled={!hasResources}>
            Recursos
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analysis" className="mt-4">
          {hasAnalysis ? (
            <AnimatePresence>
              <motion.div key="analysis" {...fadeIn}>
                <AnalysisPanel data={data.analysis!} />
              </motion.div>
            </AnimatePresence>
          ) : isFinal ? (
            <UnavailableSection label="El análisis de requerimientos no está disponible para este proyecto." />
          ) : (
            <SectionSkeleton />
          )}
        </TabsContent>

        <TabsContent value="architecture" className="mt-4">
          {hasArchitecture ? (
            <AnimatePresence>
              <motion.div key="arch" {...fadeIn}>
                <ArchitecturePanel data={data.architecture!} />
              </motion.div>
            </AnimatePresence>
          ) : isFinal ? (
            <UnavailableSection label="La arquitectura no está disponible para este proyecto." />
          ) : (
            <SectionSkeleton />
          )}
        </TabsContent>

        <TabsContent value="tasks" className="mt-4">
          {hasTasks ? (
            <AnimatePresence>
              <motion.div key="tasks" {...fadeIn}>
                <TasksPanel tasks={data.planning!.tasks} />
              </motion.div>
            </AnimatePresence>
          ) : isFinal ? (
            <UnavailableSection label="La planificación de tareas no está disponible para este proyecto." />
          ) : (
            <SectionSkeleton />
          )}
        </TabsContent>

        <TabsContent value="complexity" className="mt-4">
          {hasComplexity ? (
            <AnimatePresence>
              <motion.div key="complexity" {...fadeIn}>
                <ComplexityPanel data={data.complexity!} />
              </motion.div>
            </AnimatePresence>
          ) : isFinal ? (
            <UnavailableSection label="El análisis de complejidad no está disponible para este proyecto." />
          ) : (
            <SectionSkeleton />
          )}
        </TabsContent>

        <TabsContent value="resources" className="mt-4">
          {hasResources ? (
            <AnimatePresence>
              <motion.div key="resources" {...fadeIn}>
                <ResourcesPanel data={data.resources!} />
              </motion.div>
            </AnimatePresence>
          ) : isFinal ? (
            <UnavailableSection label="La planificación de recursos no está disponible para este proyecto." />
          ) : (
            <SectionSkeleton />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function OverviewSkeleton() {
  return (
    <div className="rounded-xl border border-border p-5 space-y-3">
      <div className="flex gap-3">
        <Skeleton className="h-5 w-20 rounded-full" />
        <Skeleton className="h-5 w-32" />
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <div className="grid grid-cols-4 gap-3 pt-2">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 rounded-lg" />
        ))}
      </div>
    </div>
  );
}

function UnavailableSection({ label }: { label: string }) {
  return (
    <div className="rounded-lg border border-border text-muted-foreground text-sm p-8 text-center">
      {label}
    </div>
  );
}

function SectionSkeleton() {
  return (
    <div className="space-y-3">
      {[0, 1, 2].map((i) => (
        <Skeleton key={i} className="h-24 w-full rounded-lg" />
      ))}
    </div>
  );
}
