import { useQuery } from '@tanstack/react-query';
import { getHistory, getProject } from '@/api/history';

export function useHistory() {
  return useQuery({
    queryKey: ['history'],
    queryFn: getHistory,
    staleTime: 30_000,
  });
}

export function useProjectDetail(id: string | undefined) {
  return useQuery({
    queryKey: ['project', id],
    queryFn: () => getProject(id!),
    enabled: Boolean(id),
  });
}
