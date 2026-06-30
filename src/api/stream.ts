import { fetchEventSource } from '@microsoft/fetch-event-source';
import type { GraphNodeEvent } from '@/types/project';

// Mirror client.ts logic: use VITE_API_URL when set (production), otherwise
// the Vite proxy (/api/*) handles the rewrite to localhost:8000 in dev.
const _base = import.meta.env.VITE_API_URL ?? '';
const STREAM_URL = _base
  ? `${_base}/analyze-project/stream`
  : '/api/analyze-project/stream';

export function streamAnalysis(
  idea: string,
  onEvent: (event: GraphNodeEvent) => void,
  onError: (err: Error) => void,
  onDone: (projectId?: string) => void,
): () => void {
  const controller = new AbortController();

  fetchEventSource(STREAM_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idea }),
    signal: controller.signal,
    onmessage(msg) {
      if (!msg.data || msg.data === '[DONE]') return;
      try {
        const raw = JSON.parse(msg.data) as GraphNodeEvent;
        if (raw.node === '__end__') {
          onDone(raw.project_id);
          return;
        }
        // Normalize backend "running" status (was "started" in older versions)
        const event: GraphNodeEvent = {
          ...raw,
          status: (raw.status as string) === 'started' ? 'running' : raw.status,
        };
        onEvent(event);
      } catch {
        // malformed SSE data — ignore
      }
    },
    onerror(err) {
      onError(err instanceof Error ? err : new Error('Stream error'));
      throw err; // stops auto-retry
    },
    openWhenHidden: true,
  });

  return () => controller.abort();
}
