import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, Server, Layers, Cloud, Zap } from 'lucide-react';
import type { ProjectAnalysis } from '@/types/project';

interface Props {
  data: ProjectAnalysis['architecture'];
}

export function ArchitecturePanel({ data }: Props) {
  const [systemDesignExpanded, setSystemDesignExpanded] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Badge className="text-sm px-3 py-1 bg-primary/10 text-primary border-primary/20">
          {data.architecture_type}
        </Badge>
      </div>

      {data.system_design && (
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-muted-foreground" />
                Diseño del sistema
              </span>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2"
                onClick={() => setSystemDesignExpanded((v) => !v)}
              >
                {systemDesignExpanded ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p
              className={`text-sm text-muted-foreground leading-relaxed ${
                systemDesignExpanded ? '' : 'line-clamp-3'
              }`}
            >
              {data.system_design}
            </p>
          </CardContent>
        </Card>
      )}

      {data.technology_stack?.length > 0 && (
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center gap-2">
              <Server className="h-4 w-4 text-muted-foreground" />
              Stack tecnológico
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="flex flex-wrap gap-1.5">
              {data.technology_stack.map((tech) => (
                <Badge key={tech} variant="secondary" className="text-xs">
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {data.core_components?.length > 0 && (
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm">Componentes core</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {data.core_components.map((comp) => (
                <div
                  key={comp}
                  className="text-xs bg-muted/40 rounded-md px-3 py-2 border border-border"
                >
                  {comp}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.infrastructure?.length > 0 && (
          <Card>
            <CardHeader className="pb-2 pt-4 px-4">
              <CardTitle className="text-sm flex items-center gap-2">
                <Cloud className="h-4 w-4 text-muted-foreground" />
                Infraestructura
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <ul className="space-y-1.5">
                {data.infrastructure.map((item, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
        {data.scalability_strategy?.length > 0 && (
          <Card className="border-green-500/20 bg-green-500/5">
            <CardHeader className="pb-2 pt-4 px-4">
              <CardTitle className="text-sm flex items-center gap-2">
                <Zap className="h-4 w-4 text-green-400" />
                Estrategia de escalabilidad
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <ul className="space-y-1.5">
                {data.scalability_strategy.map((item, i) => (
                  <li key={i} className="text-sm flex gap-2">
                    <span className="text-green-400 mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
