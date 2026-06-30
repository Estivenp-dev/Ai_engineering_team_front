import client from './client';
import type { ProjectAnalysis, ProjectType } from '@/types/project';

export async function analyzeProject(idea: string): Promise<ProjectAnalysis> {
  const { data } = await client.post<ProjectAnalysis>('/analyze-project', { idea });
  return { ...data, project_type: data.project_type?.toUpperCase() as ProjectType };
}
