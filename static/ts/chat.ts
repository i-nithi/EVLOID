declare global {
  interface Window { EVLOID_CHAT_ENDPOINT?: string; }
}

const MAX_MESSAGE_LENGTH = 800;

function appendMessage(container: HTMLElement, text: string, kind: 'assistant' | 'visitor'): void {
  const message = document.createElement('p');
  message.className = `chat-widget__message chat-widget__message--${kind}`;
  message.textContent = text;
  container.append(message);
  container.scrollTop = container.scrollHeight;
}

export function initChat(): void {
  const launcher = document.querySelector<HTMLButtonElement>('[data-chat-launcher]');
  const panel = document.querySelector<HTMLElement>('[data-chat-panel]');
  const close = document.querySelector<HTMLButtonElement>('[data-chat-close]');
  const form = document.querySelector<HTMLFormElement>('[data-chat-form]');
  const input = document.querySelector<HTMLTextAreaElement>('[data-chat-input]');
  const messages = document.querySelector<HTMLElement>('[data-chat-messages]');
  const status = document.querySelector<HTMLElement>('[data-chat-status]');
  const submit = document.querySelector<HTMLButtonElement>('[data-chat-submit]');
  if (!launcher || !panel || !close || !form || !input || !messages || !status || !submit) return;

  const setOpen = (open: boolean): void => {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    if (open) input.focus();
  };
  launcher.addEventListener('click', () => setOpen(panel.hidden));
  close.addEventListener('click', () => { setOpen(false); launcher.focus(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) { setOpen(false); launcher.focus(); }
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message) { status.textContent = 'Please enter a message before sending.'; input.focus(); return; }
    if (message.length > MAX_MESSAGE_LENGTH) { status.textContent = `Please keep your message under ${MAX_MESSAGE_LENGTH} characters.`; input.focus(); return; }
    const endpoint = window.EVLOID_CHAT_ENDPOINT;
    if (!endpoint) { status.textContent = 'Chat is not configured yet. Please use our contact page.'; return; }
    appendMessage(messages, message, 'visitor');
    input.value = '';
    input.disabled = true;
    submit.disabled = true;
    status.textContent = 'Thinking…';
    try {
      const response = await fetch(`${endpoint}/api/chat`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message }),
      });
      const payload = await response.json().catch(() => null) as { reply?: string; error?: string } | null;
      if (!response.ok || !payload?.reply) throw new Error(payload?.error || 'The chat service is unavailable.');
      appendMessage(messages, payload.reply, 'assistant');
      status.textContent = '';
    } catch (error) {
      status.textContent = `${error instanceof Error ? error.message : 'Unable to send your message.'} Please try again.`;
    } finally {
      input.disabled = false;
      submit.disabled = false;
      input.focus();
    }
  });
}
