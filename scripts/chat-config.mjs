import { readFileSync } from 'node:fs';

const PRODUCTION_CHAT_ENDPOINT = 'https://evloid-ai.antoniusjairusofficial.workers.dev';

function localValue(name) {
  try {
    const env = readFileSync('.env.local', 'utf8');
    return env.match(new RegExp(`^\\s*${name}\\s*=\\s*["']?([^\\s"'#]+)["']?\\s*$`, 'm'))?.[1] || '';
  } catch {
    return '';
  }
}

export function chatEndpoint() {
  return (process.env.EVLOID_CHAT_ENDPOINT || localValue('EVLOID_CHAT_ENDPOINT') || PRODUCTION_CHAT_ENDPOINT).trim().replace(/\/$/, '');
}

export function chatConfigScript() {
  return `window.EVLOID_CHAT_ENDPOINT = ${JSON.stringify(chatEndpoint())};\n`;
}
