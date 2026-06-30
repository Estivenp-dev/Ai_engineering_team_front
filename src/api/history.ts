import client from './client';
import type { ProjectSummary, ProjectAnalysis, ProjectType } from '@/types/project';

function normalizeProjectType(raw: string): ProjectType {
  return raw.toUpperCase() as ProjectType;
}

export async function getHistory(): Promise<ProjectSummary[]> {
  const { data } = await client.get<ProjectSummary[]>('/projects');
  return data.map((p) => ({ ...p, project_type: normalizeProjectType(p.project_type) }));
}

export async function getProject(id: string): Promise<ProjectAnalysis> {
  const { data } = await client.get<ProjectAnalysis>(`/projects/${id}`);
  // LangGraph may persist architecture as an array due to state accumulation; unwrap it.
  const architecture = Array.isArray(data.architecture)
    ? data.architecture[0] ?? data.architecture
    : data.architecture;
  return { ...data, project_type: normalizeProjectType(data.project_type), architecture };
}
