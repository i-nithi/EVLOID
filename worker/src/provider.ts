import { EVLOID_FACTS, SYSTEM_PROMPT } from './facts';

const GROQ_CHAT_COMPLETIONS_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'openai/gpt-oss-20b';

export class ProviderError extends Error {
  constructor(public readonly status: number, message: string, public readonly retryAfter?: string | null) {
    super(message);
  }
}

interface GroqResponse {
  choices?: Array<{ message?: { content?: string | null } }>;
}

export interface ConversationTurn { role: 'user' | 'assistant'; content: string; }

export async function createReply(message: string, history: ConversationTurn[], apiKey: string | undefined, signal: AbortSignal): Promise<string> {
  if (!apiKey) throw new ProviderError(503, 'The chat service is not configured.');
  let response: Response;
  try {
    response = await fetch(GROQ_CHAT_COMPLETIONS_URL, {
      method: 'POST',
      signal,
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: GROQ_MODEL,
        temperature: 0.2,
        max_completion_tokens: 360,
        messages: [
          { role: 'system', content: `${SYSTEM_PROMPT}\n\nEVLOID facts:\n${EVLOID_FACTS}` },
          ...history,
          { role: 'user', content: message },
        ],
      }),
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') throw error;
    throw new ProviderError(502, 'The chat service is temporarily unavailable.');
  }
  if (!response.ok) {
    if (response.status === 429) throw new ProviderError(429, 'EVLOID chat is busy. Please try again shortly.', response.headers.get('Retry-After'));
    throw new ProviderError(502, 'The chat service is temporarily unavailable.');
  }
  let payload: GroqResponse;
  try { payload = await response.json() as GroqResponse; } catch { throw new ProviderError(502, 'The chat service returned an invalid response.'); }
  const reply = payload.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new ProviderError(502, 'The chat service returned an empty response.');
  return reply;
}
