export const NAVIGATION_ACTIONS = {
  team: { href: 'https://evloid.com/team/', label: 'Meet Our Team' },
  projects: { href: 'https://evloid.com/projects/', label: 'Explore Our Projects' },
  services: { href: 'https://evloid.com/services/', label: 'Explore Services' },
  contact: { href: 'https://evloid.com/contact/', label: 'Contact Our Team' },
} as const;

export type NavigationTarget = keyof typeof NAVIGATION_ACTIONS;
export interface ChatAction { type: 'navigate'; target: NavigationTarget; }
export interface ChatResponse { reply: string; actions: ChatAction[]; }

export function validateResponse(value: unknown): ChatResponse | null {
  if (!value || typeof value !== 'object') return null;
  const candidate = value as { reply?: unknown; actions?: unknown };
  if (typeof candidate.reply !== 'string' || !candidate.reply.trim() || candidate.reply.length > 2_400 || !Array.isArray(candidate.actions) || candidate.actions.length > 1) return null;
  const actions: ChatAction[] = [];
  for (const action of candidate.actions) {
    if (!action || typeof action !== 'object') return null;
    const item = action as { type?: unknown; target?: unknown };
    if (item.type !== 'navigate' || typeof item.target !== 'string' || !Object.hasOwn(NAVIGATION_ACTIONS, item.target)) return null;
    actions.push({ type: 'navigate', target: item.target as NavigationTarget });
  }
  return { reply: candidate.reply.trim(), actions };
}
