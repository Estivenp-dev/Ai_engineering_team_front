export type ProjectType = 'AI' | 'BACKEND' | 'FRONTEND' | 'MOBILE' | 'DESKTOP';

export interface ComplexityDimension {
  score: number;
  complexity: string;
}

export interface ComplexityResponse {
  overall_complexity: string;
  overall_score: number;
  estimated_scale: string;
  backend: ComplexityDimension;
  frontend: ComplexityDimension;
  database: ComplexityDimension;
  devops: ComplexityDimension;
  integrations: ComplexityDimension;
  security: ComplexityDimension;
  scalability: ComplexityDimension;
  ai: ComplexityDimension;
  architecture_complexity: ComplexityDimension;
  risk_assessment: {
    technical_risk_score: number;
    integration_risk_score: number;
    delivery_risk_score: number;
    uncertainty_score: number;
  };
  key_complexity_drivers: string[];
}

export interface TeamMember {
  role: string;
  seniority: string;
  quantity: number;
  allocation_percent: number;
  phase: string;
  duration_months: number;
  justification: string;
}

export interface ProjectRisk {
  risk: string;
  impact: 'low' | 'medium' | 'high';
  mitigation: string;
}

export interface ProjectTask {
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
}

export interface ProjectAnalysis {
  idea: string;
  project_type: ProjectType;
  analysis: {
    project_summary: string;
    business_goals: string[];
    technical_challenges: string[];
    system_constraints: string[];
    scalability_risks: string[];
    recommended_architecture: string[];
  };
  architecture: {
    architecture_type: string | null;
    system_design: string | null;
    core_components: string[];
    technology_stack: string[];
    infrastructure: string[];
    scalability_strategy: string[];
  };
  planning: {
    tasks: ProjectTask[];
  };
  complexity: ComplexityResponse;
  resources: {
    estimated_duration_months: number;
    total_estimated_cost_usd: number | null;
    team: TeamMember[];
    project_risks: ProjectRisk[];
    assumptions: string[];
    recommendations: string[];
  };
}

export interface ProjectSummary {
  id: string;
  idea: string;
  project_type: ProjectType;
  complexity_overall: number | null;
  complexity_level: string | null;
  created_at: string | null;
  estimated_duration_months?: number;
  total_estimated_cost_usd?: number;
}

export interface GraphNodeEvent {
  node: string;
  status: 'running' | 'completed' | 'error';
  elapsed_ms?: number;
  output?: Partial<ProjectAnalysis>;
  error?: string;
  project_id?: string;
}

export type NodeStatus = 'idle' | 'running' | 'completed' | 'error' | 'skipped';

export interface NodeState {
  status: NodeStatus;
  elapsed_ms?: number;
  output?: Partial<ProjectAnalysis>;
}

export const GRAPH_NODES = [
  'classify_project',
  'retrieve_memories',
  'analyze_requirements',
  'route_architecture',
  'ai_architecture',
  'backend_architecture',
  'frontend_architecture',
  'mobile_architecture',
  'desktop_architecture',
  'generate_tasks',
  'analyze_complexity',
  'plan_resources',
  'store_memory',
] as const;

export type GraphNodeName = (typeof GRAPH_NODES)[number];

export const ARCHITECTURE_NODES: GraphNodeName[] = [
  'ai_architecture',
  'backend_architecture',
  'frontend_architecture',
  'mobile_architecture',
  'desktop_architecture',
];
