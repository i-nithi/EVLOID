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
    const url = new URL(value, location.origin);
    return url.origin === location.origin && Object.values(NAVIGATION_ACTIONS).some(action => action.href === url.pathname) && !url.search && !url.hash ? url.pathname : null;
  } catch { return null; }
}

/** Render the deliberately small Markdown subset used by the assistant.
 * Text is always created as text nodes: raw HTML is never interpreted. */
function appendInlineMarkdown(target: HTMLElement, source: string): void {
  const token = /\[([^\]]+)\]\(([^\s)]+)\)|(\*\*[^*]+\*\*)|(`[^`]+`)|(\*[^*]+\*)/g;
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
    } else if (match[3]) {
      const strong = document.createElement('strong');
      strong.textContent = match[3].slice(2, -2);
      target.append(strong);
    } else {
      const element = document.createElement(match[4] ? 'code' : 'em');
      element.textContent = (match[4] || match[5]).slice(1, -1);
      target.append(element);
    }
    cursor = (match.index || 0) + match[0].length;
  }
  target.append(document.createTextNode(source.slice(cursor)));
}

function nearBottom(container: HTMLElement): boolean {
  return container.scrollHeight - container.scrollTop - container.clientHeight < 80;
}

function addCopyControl(body: HTMLElement, text: string): void {
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'chat-widget__copy';
  button.setAttribute('aria-label', 'Copy response'); button.title = 'Copy response';
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="11" rx="2"></rect><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path></svg>';
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      button.setAttribute('aria-label', 'Response copied'); button.title = 'Copied';
      button.classList.add('is-copied');
      window.setTimeout(() => { button.setAttribute('aria-label', 'Copy response'); button.title = 'Copy response'; button.classList.remove('is-copied'); }, 2000);
    } catch { button.setAttribute('aria-label', 'Copy failed'); button.title = 'Copy failed'; }
  });
  body.append(button);
}

function appendMessage(container: HTMLElement, text: string, kind: 'assistant' | 'visitor'): HTMLElement {
  const shouldScroll = nearBottom(container);
  const message = document.createElement('div');
  message.className = `chat-widget__message chat-widget__message--${kind}`;
  if (kind === 'visitor') message.textContent = text;
  else {
    const avatar = document.createElement('img');
    avatar.className = 'chat-widget__avatar'; avatar.src = '/static/img/evloid-favicon-2026-32.png'; avatar.alt = '';
    const body = document.createElement('div'); body.className = 'chat-widget__message-body';
    const sender = document.createElement('span'); sender.className = 'chat-widget__sender'; sender.textContent = 'EVLOID';
    body.append(sender); message.append(avatar, body);
    const lines = text.split(/\r?\n/);
    let list: HTMLOListElement | HTMLUListElement | null = null;
    let code: HTMLElement | null = null;
    for (const line of lines) {
      if (/^\s*```/.test(line)) {
        if (code) code = null;
        else { const pre = document.createElement('pre'); code = document.createElement('code'); pre.append(code); body.append(pre); }
        list = null; continue;
      }
      if (code) { code.textContent += (code.textContent ? '\n' : '') + line; continue; }
      const item = line.match(/^\s*(?:([-*])|(\d+)\.)\s+(.+)$/);
      if (item) {
        const tag = item[2] ? 'OL' : 'UL';
        if (!list || list.tagName !== tag) { list = document.createElement(item[2] ? 'ol' : 'ul'); body.append(list); }
        const li = document.createElement('li');
        appendInlineMarkdown(li, item[3]);
        list.append(li);
      } else {
        list = null;
        if (!line.trim()) continue;
        const paragraph = document.createElement('p');
        appendInlineMarkdown(paragraph, line);
        body.append(paragraph);
      }
    }
    addCopyControl(body, text);
  }
  container.append(message);
  if (shouldScroll) container.scrollTop = container.scrollHeight;
  return message;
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
    const body = container.lastElementChild?.querySelector('.chat-widget__message-body');
    if (body) body.insertBefore(link, body.querySelector('.chat-widget__copy'));
    else container.append(link);
  }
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
  const newChat = document.querySelector<HTMLButtonElement>('[data-chat-new]');
  const form = document.querySelector<HTMLFormElement>('[data-chat-form]');
  const input = document.querySelector<HTMLTextAreaElement>('[data-chat-input]');
  const messages = document.querySelector<HTMLElement>('[data-chat-messages]');
  const status = document.querySelector<HTMLElement>('[data-chat-status]');
  const submit = document.querySelector<HTMLButtonElement>('[data-chat-submit]');
  if (!launcher || !stage || !panel || !close || !newChat || !form || !input || !messages || !status || !submit) return;
  const layers = Array.from(stage.querySelectorAll<HTMLElement>('[data-chat-layer]'));
  const content = Array.from(stage.querySelectorAll<HTMLElement>('[data-chat-content]'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileLayout = window.matchMedia('(max-width: 760px)');
  let state: ChatState = 'closed';
  let timeline: gsap.core.Timeline | null = null;
  let sending = false;
  const updateComposer = (): void => {
    input.style.height = 'auto';
    input.style.height = `${Math.min(Math.max(input.scrollHeight, 38), 150)}px`;
    submit.disabled = sending || !input.value.trim();
  };
  input.addEventListener('input', updateComposer);
  updateComposer();

  const greeting = messages.firstElementChild?.cloneNode(true) as HTMLElement | undefined;
  const greetingText = greeting?.querySelector('p');
  if (greetingText) {
    greetingText.textContent = "Hello there, welcome to Evloid! I'm Evloid's Personal Intelligence Engine.";
    const question = document.createElement('p'); question.className = 'chat-widget__welcome-question'; question.textContent = 'What are we building today?';
    greetingText.after(question);
  }
  let history = readHistory();
  if (history.length) {
    messages.replaceChildren();
    history.forEach(turn => appendMessage(messages, turn.text, turn.role));
  } else if (greeting) messages.replaceChildren(greeting.cloneNode(true));
  let lastMessage = '';
  newChat.addEventListener('click', () => {
    if (sending) return;
    if ((history.length || input.value.trim()) && !window.confirm('Start a new conversation? This will clear the current chat and draft.')) return;
    history = []; saveHistory(history); lastMessage = '';
    messages.replaceChildren();
    if (greeting) messages.append(greeting.cloneNode(true));
    status.replaceChildren(); input.value = ''; updateComposer(); input.focus();
  });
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
    gsap.killTweensOf(panel);
    state = 'opening';
    stage.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    document.body.classList.add('chat-split-open');
    refreshPageLayout();
    const entranceOffset = mobileLayout.matches ? -112 : 112;
    gsap.set(layers, { xPercent: entranceOffset, autoAlpha: 1, pointerEvents: 'none' });
    gsap.set(panel, { xPercent: entranceOffset, autoAlpha: 1, pointerEvents: 'none' });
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
      xPercent: mobileLayout.matches ? -112 : 112, autoAlpha: 0, duration: reducedMotion.matches ? 0.01 : 0.36, ease: 'power3.in',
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
    if (sending) return;
    sending = true;
    newChat.disabled = true;
    lastMessage = message;
    status.replaceChildren();
    if (!retrying) {
      appendMessage(messages, message, 'visitor');
      history.push({ role: 'visitor', text: message });
      saveHistory(history);
    }
    input.value = '';
    input.disabled = true;
    updateComposer();
    const typing = document.createElement('div');
    typing.className = 'chat-widget__message chat-widget__message--assistant';
    const avatar = document.createElement('img'); avatar.className = 'chat-widget__avatar'; avatar.src = '/static/img/evloid-favicon-2026-32.png'; avatar.alt = '';
    const dots = document.createElement('span');
    dots.className = 'chat-widget__typing';
    for (let i = 0; i < 3; i++) dots.append(document.createElement('i'));
    typing.setAttribute('aria-label', 'EVLOID is typing');
    typing.setAttribute('role', 'status');
    typing.append(avatar, dots);
    const shouldScroll = nearBottom(messages);
    messages.append(typing);
    if (shouldScroll) messages.scrollTop = messages.scrollHeight;
    try {
      const endpoint = window.EVLOID_CHAT_ENDPOINT;
      if (!endpoint) throw new Error('Chat is not configured yet. Please use our contact page.');
      const response = await fetch(`${endpoint}/api/chat`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history: history.slice(0, -1) }),
      });
      const payload = await response.json().catch(() => null) as ChatPayload | null;
      if (!response.ok || !payload?.reply) throw new Error(payload?.error || 'The chat service is unavailable.');
      typing.remove();
      appendMessage(messages, payload.reply, 'assistant');
      appendActions(messages, payload.actions);
      history.push({ role: 'assistant', text: payload.reply });
      history = history.slice(-MAX_HISTORY_TURNS);
      saveHistory(history);
      status.replaceChildren();
    } catch (error) {
      typing.remove();
      status.replaceChildren(document.createTextNode(`${error instanceof Error ? error.message : 'Unable to send your message.'} `));
      const retry = document.createElement('button');
      retry.type = 'button'; retry.className = 'chat-widget__retry'; retry.textContent = 'Try again';
      retry.addEventListener('click', () => { void send(lastMessage, true); });
      status.append(retry);
      appendActions(messages, [{ type: 'navigate', target: 'contact' }]);
    } finally {
      sending = false;
      newChat.disabled = false;
      input.disabled = false;
      updateComposer();
      if (state === 'open') input.focus();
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
