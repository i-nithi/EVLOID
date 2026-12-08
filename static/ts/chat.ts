import { gsap } from 'gsap';

declare global {
  interface Window { EVLOID_CHAT_ENDPOINT?: string; }
}

const MAX_MESSAGE_LENGTH = 800;
const MAX_HISTORY_TURNS = 12;
const SESSION_STORAGE_KEY = 'evloid-chat-history-v1';

type ChatRole = 'assistant' | 'visitor';
interface ChatTurn { role: ChatRole; text: string; }
type NavigationTarget = 'team' | 'projects' | 'services' | 'contact';
type ChatState = 'closed' | 'opening' | 'open' | 'closing';
interface ChatAction { type: 'navigate'; target: NavigationTarget; }
interface ChatPayload { reply?: string; actions?: ChatAction[]; error?: string; }

const NAVIGATION_ACTIONS: Record<NavigationTarget, { href: string; label: string }> = {
  team: { href: '/team/', label: 'Meet Our Team' },
  projects: { href: '/projects/', label: 'Explore Our Projects' },
  services: { href: '/services/', label: 'Explore Services' },
  contact: { href: '/contact/', label: 'Contact Our Team' },
};

function safeUrl(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch { return null; }
}

/** Render the deliberately small Markdown subset used by the assistant.
 * Text is always created as text nodes: raw HTML is never interpreted. */
function appendInlineMarkdown(target: HTMLElement, source: string): void {
  const token = /\[([^\]]+)\]\(([^\s)]+)\)|(\*\*[^*]+\*\*)/g;
  let cursor = 0;
  for (const match of source.matchAll(token)) {
    target.append(document.createTextNode(source.slice(cursor, match.index)));
    if (match[1] && match[2]) {
      const href = safeUrl(match[2]);
      if (href) {
        const link = document.createElement('a');
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = match[1];
        target.append(link);
      } else target.append(document.createTextNode(match[0]));
    } else {
      const strong = document.createElement('strong');
      strong.textContent = match[3].slice(2, -2);
      target.append(strong);
    }
    cursor = (match.index || 0) + match[0].length;
  }
  target.append(document.createTextNode(source.slice(cursor)));
}

function appendMessage(container: HTMLElement, text: string, kind: 'assistant' | 'visitor'): void {
  const message = document.createElement('div');
  message.className = `chat-widget__message chat-widget__message--${kind}`;
  if (kind === 'visitor') message.textContent = text;
  else {
    const lines = text.split(/\r?\n/);
    let list: HTMLUListElement | null = null;
    for (const line of lines) {
      const item = line.match(/^\s*[-*]\s+(.+)$/);
      if (item) {
        if (!list) { list = document.createElement('ul'); message.append(list); }
        const li = document.createElement('li');
        appendInlineMarkdown(li, item[1]);
        list.append(li);
      } else {
        list = null;
        const paragraph = document.createElement('p');
        appendInlineMarkdown(paragraph, line);
        message.append(paragraph);
      }
    }
  }
  container.append(message);
  container.scrollTop = container.scrollHeight;
}

function appendActions(container: HTMLElement, actions: unknown): void {
  if (!Array.isArray(actions)) return;
  for (const action of actions.slice(0, 1)) {
    if (!action || action.type !== 'navigate' || typeof action.target !== 'string' || !Object.hasOwn(NAVIGATION_ACTIONS, action.target)) continue;
    const item = NAVIGATION_ACTIONS[action.target as NavigationTarget];
    const link = document.createElement('a');
    link.className = 'chat-widget__action-link';
    link.href = item.href;
    link.textContent = item.label;
    container.append(link);
  }
  container.scrollTop = container.scrollHeight;
}

function readHistory(): ChatTurn[] {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(SESSION_STORAGE_KEY) || '[]') as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((turn): turn is ChatTurn => Boolean(turn) && typeof turn === 'object'
      && (turn as ChatTurn).role !== undefined && ((turn as ChatTurn).role === 'assistant' || (turn as ChatTurn).role === 'visitor')
      && typeof (turn as ChatTurn).text === 'string' && (turn as ChatTurn).text.length <= MAX_MESSAGE_LENGTH).slice(-MAX_HISTORY_TURNS);
  } catch { return []; }
}

function saveHistory(history: ChatTurn[]): void {
  try { sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(history.slice(-MAX_HISTORY_TURNS))); } catch { /* Storage may be unavailable. */ }
}

export function initChat(): void {
  const launcher = document.querySelector<HTMLButtonElement>('[data-chat-launcher]');
  const stage = document.querySelector<HTMLElement>('[data-chat-stage]');
  const panel = document.querySelector<HTMLElement>('[data-chat-panel]');
  const close = document.querySelector<HTMLButtonElement>('[data-chat-close]');
  const form = document.querySelector<HTMLFormElement>('[data-chat-form]');
  const input = document.querySelector<HTMLTextAreaElement>('[data-chat-input]');
  const messages = document.querySelector<HTMLElement>('[data-chat-messages]');
  const status = document.querySelector<HTMLElement>('[data-chat-status]');
  const submit = document.querySelector<HTMLButtonElement>('[data-chat-submit]');
  if (!launcher || !stage || !panel || !close || !form || !input || !messages || !status || !submit) return;
  const layers = Array.from(stage.querySelectorAll<HTMLElement>('[data-chat-layer]'));
  const content = Array.from(stage.querySelectorAll<HTMLElement>('[data-chat-content]'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let state: ChatState = 'closed';
  let timeline: gsap.core.Timeline | null = null;

  let history = readHistory();
  if (history.length) {
    messages.replaceChildren();
    history.forEach(turn => appendMessage(messages, turn.text, turn.role));
  }
  let lastMessage = '';
  const refreshPageLayout = (): void => { window.dispatchEvent(new Event('resize')); };

  const finishOpen = (): void => {
    gsap.set(layers, { autoAlpha: 0 });
    gsap.set([panel, ...content], { xPercent: 0, y: 0, autoAlpha: 1, pointerEvents: 'auto' });
    state = 'open';
    input.focus();
  };
  const openChat = (): void => {
    if (state === 'open' || state === 'opening') return;
    timeline?.kill();
    state = 'opening';
    stage.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    document.body.classList.add('chat-split-open');
    refreshPageLayout();
    gsap.set(layers, { xPercent: 112, autoAlpha: 1, pointerEvents: 'none' });
    gsap.set(panel, { xPercent: 112, autoAlpha: 1, pointerEvents: 'none' });
    gsap.set(content, { y: 10, autoAlpha: 0 });
    if (reducedMotion.matches) {
      gsap.set([...layers, panel, ...content], { xPercent: 0, y: 0, autoAlpha: 1 });
      finishOpen();
      return;
    }
    timeline = gsap.timeline({ defaults: { ease: 'power4.out' }, onComplete: finishOpen });
    timeline
      .to(layers[0], { xPercent: 0, duration: 0.5 }, 0)
      .to(layers[1], { xPercent: 0, duration: 0.5 }, 0.08)
      .to(layers[2], { xPercent: 0, duration: 0.5 }, 0.16)
      .to(panel, { xPercent: 0, duration: 0.65 }, 0.24)
      .to(content, { y: 0, autoAlpha: 1, duration: 0.38, stagger: 0.05 }, 0.54);
  };
  const closeChat = (): void => {
    if (state === 'closed' || state === 'closing') return;
    timeline?.kill();
    state = 'closing';
    launcher.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('chat-split-open');
    refreshPageLayout();
    gsap.to(panel, {
      xPercent: 112, autoAlpha: 0, duration: reducedMotion.matches ? 0.01 : 0.36, ease: 'power3.in',
      onComplete: () => {
        stage.hidden = true;
        gsap.set([...layers, panel, ...content], { clearProps: 'transform,opacity,visibility,pointerEvents' });
        state = 'closed';
        launcher.focus();
      },
    });
  };
  launcher.addEventListener('click', openChat);
  close.addEventListener('click', closeChat);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && state !== 'closed') closeChat();
  });

  const send = async (message: string, retrying = false): Promise<void> => {
    lastMessage = message;
    status.replaceChildren();
    if (!retrying) {
      appendMessage(messages, message, 'visitor');
      history.push({ role: 'visitor', text: message });
      saveHistory(history);
    }
    input.value = '';
    input.disabled = true;
    submit.disabled = true;
    const typing = document.createElement('span');
    typing.className = 'chat-widget__typing';
    typing.textContent = 'EVLOID is typing';
    typing.setAttribute('aria-label', 'EVLOID is typing');
    status.append(typing);
    try {
      const endpoint = window.EVLOID_CHAT_ENDPOINT;
      if (!endpoint) throw new Error('Chat is not configured yet. Please use our contact page.');
      const response = await fetch(`${endpoint}/api/chat`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history: history.slice(0, -1) }),
      });
      const payload = await response.json().catch(() => null) as ChatPayload | null;
      if (!response.ok || !payload?.reply) throw new Error(payload?.error || 'The chat service is unavailable.');
      appendMessage(messages, payload.reply, 'assistant');
      appendActions(messages, payload.actions);
      history.push({ role: 'assistant', text: payload.reply });
      history = history.slice(-MAX_HISTORY_TURNS);
      saveHistory(history);
      status.replaceChildren();
    } catch (error) {
      status.replaceChildren(document.createTextNode(`${error instanceof Error ? error.message : 'Unable to send your message.'} `));
      const retry = document.createElement('button');
      retry.type = 'button'; retry.className = 'chat-widget__retry'; retry.textContent = 'Try again';
      retry.addEventListener('click', () => { void send(lastMessage, true); });
      status.append(retry);
      appendActions(messages, [{ type: 'navigate', target: 'contact' }]);
    } finally {
      input.disabled = false;
      submit.disabled = false;
      input.focus();
    }
  };

  input.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.shiftKey || event.ctrlKey || event.altKey || event.metaKey || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    if (!submit.disabled && !event.repeat) form.requestSubmit();
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message) { status.textContent = 'Please enter a message before sending.'; input.focus(); return; }
    if (message.length > MAX_MESSAGE_LENGTH) { status.textContent = `Please keep your message under ${MAX_MESSAGE_LENGTH} characters.`; input.focus(); return; }
    await send(message);
  });
}
