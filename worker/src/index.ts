import { createReply, ProviderError, type ConversationTurn } from './provider';
import { authoritativeReply } from './factual-layer';
import { INTELLIGENCE_VERSION } from './facts';

interface Env { GROQ_API_KEY?: string; LOCAL_DEV_ORIGINS?: string; }
const MAX_BODY_BYTES = 8_192;
const MAX_MESSAGE_LENGTH = 800;
const MAX_HISTORY_TURNS = 12;
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 12;
const requests = new Map<string, number[]>();

function allowedOrigin(request: Request, env: Env): string | null {
  const origin = request.headers.get('Origin');
  if (!origin) return null;
  const local = (env.LOCAL_DEV_ORIGINS || '').split(',').map(value => value.trim()).filter(Boolean);
  return origin === 'https://evloid.com' || local.includes(origin) ? origin : null;
}

function headers(origin: string | null): HeadersInit {
  return { 'Content-Type': 'application/json; charset=utf-8', ...(origin ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : {}) };
}

function json(body: object, status: number, origin: string | null): Response { return new Response(JSON.stringify(body), { status, headers: headers(origin) }); }

function withinRateLimit(key: string): boolean {
  const now = Date.now();
  const recent = (requests.get(key) || []).filter(time => now - time < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return false;
  recent.push(now); requests.set(key, recent); return true;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = allowedOrigin(request, env);
    if (request.method === 'OPTIONS') {
      if (!origin) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: { ...headers(origin), 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
    }
    if (new URL(request.url).pathname !== '/api/chat') return json({ error: 'Not found.' }, 404, origin);
    if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405, origin);
    if (!origin) return json({ error: 'Origin is not allowed.' }, 403, origin);
    const contentLength = Number(request.headers.get('Content-Length') || 0);
    if (contentLength > MAX_BODY_BYTES) return json({ error: 'Request is too large.' }, 413, origin);
    const ip = request.headers.get('CF-Connecting-IP') || 'local';
    if (!withinRateLimit(ip)) return json({ error: 'Too many requests. Please try again shortly.' }, 429, origin);
    let payload: { message?: unknown; history?: unknown };
    try {
      const body = await request.text();
      if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES) return json({ error: 'Request is too large.' }, 413, origin);
      payload = JSON.parse(body) as { message?: unknown };
    } catch { return json({ error: 'Please send a valid JSON message.' }, 400, origin); }
    const message = typeof payload.message === 'string' ? payload.message.trim() : '';
    if (!message || message.length > MAX_MESSAGE_LENGTH) return json({ error: `Message must be between 1 and ${MAX_MESSAGE_LENGTH} characters.` }, 400, origin);
    const rawHistory = payload.history === undefined ? [] : payload.history;
    if (!Array.isArray(rawHistory) || rawHistory.length > MAX_HISTORY_TURNS) return json({ error: 'Conversation history is invalid.' }, 400, origin);
    const history: ConversationTurn[] = [];
    for (const turn of rawHistory) {
      if (!turn || typeof turn !== 'object') return json({ error: 'Conversation history is invalid.' }, 400, origin);
      const item = turn as { role?: unknown; text?: unknown };
      if ((item.role !== 'visitor' && item.role !== 'assistant') || typeof item.text !== 'string' || !item.text.trim() || item.text.length > MAX_MESSAGE_LENGTH) return json({ error: 'Conversation history is invalid.' }, 400, origin);
      history.push({ role: item.role === 'visitor' ? 'user' : 'assistant', content: item.text.trim() });
    }
    // Straightforward company facts and safety boundaries are enforced before
    // inference, so a model cannot forget founder-approved information.
    const factual = authoritativeReply(message);
    if (factual) return json(factual, 200, origin);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);
    try {
      const reply = await createReply(message, history, env.GROQ_API_KEY, controller.signal);
      return json(reply, 200, origin);
    } catch (error) {
      if (error instanceof ProviderError) {
        const response = json({ error: error.message }, error.status, origin);
        if (error.retryAfter) response.headers.set('Retry-After', error.retryAfter);
        return response;
      }
      const status = error instanceof Error && error.name === 'AbortError' ? 504 : 502;
      return json({ error: status === 504 ? 'The chat service timed out. Please try again.' : 'The chat service is temporarily unavailable.' }, status, origin);
    } finally { clearTimeout(timeout); }
  },
};

// Kept in the deployed bundle as a non-sensitive marker for release audits.
void INTELLIGENCE_VERSION;
