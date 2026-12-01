import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { web3FormsConfigScript } from './web3forms-config.mjs';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('index.html', 'dist/index.html');
await cp('static', 'dist/static', { recursive: true, filter: (source) => !source.includes('/ts/') && !source.endsWith('/ts') });

await writeFile('dist/static/js/web3forms-config.js', web3FormsConfigScript());
