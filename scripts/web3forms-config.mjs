import { readFileSync } from 'node:fs';

// This key identifies a Web3Forms form and is intentionally public in the
// browser. Environment values take precedence over the local development file.
export function web3FormsKey() {
  if (process.env.WEB3FORMS_ACCESS_KEY) return process.env.WEB3FORMS_ACCESS_KEY.trim();
  try {
    const env = readFileSync('.env.local', 'utf8');
    return env.match(/^\s*WEB3FORMS_ACCESS_KEY\s*=\s*["']?([^\s"'#]+)["']?\s*$/m)?.[1] || '';
  } catch (error) {
    if (error?.code === 'ENOENT') return '';
    throw error;
  }
}

export function web3FormsConfigScript() {
  return `window.PSEUDOCODE_WEB3FORMS_KEY = ${JSON.stringify(web3FormsKey())};\n`;
}
