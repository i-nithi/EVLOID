# Evloid

Static website built with HTML, CSS and TypeScript. GSAP and Three.js run in the browser; no Python server is required.

## Build and preview

```sh
npm ci
cp .env.example .env.local  # Set WEB3FORMS_ACCESS_KEY in this file
npm run typecheck
npm run build
npm run preview
```

`npm run build` bundles the frontend and creates `dist/`, the Firebase Hosting directory. Edit page content in `index.html`, styles in `static/css/`, and interactions in `static/ts/`.

## Deploy to Firebase Hosting

1. Create a Firebase project on the Spark plan and install the Firebase CLI: `npm install -g firebase-tools`.
2. Run `firebase login`, then `firebase use --add` and select your Firebase project.
3. Run `npm ci`, `npm run build`, then `firebase deploy --only hosting`.
4. Add your custom domain in Firebase Hosting if desired, following Firebase's DNS instructions.

The inquiry form submits directly to Web3Forms. Set `WEB3FORMS_ACCESS_KEY` in the build environment or in the ignored `.env.local` file before building or starting the development server; environment variables take precedence. The generated site includes this form access key in a public JavaScript configuration file, as required by Web3Forms' browser-side API. Configure the recipient in the Web3Forms account associated with the key. No email address is chosen by the website itself. The old local `inquiries.db`, if present, is not deployed and should be backed up separately if it contains inquiries.

## Chat Worker

The website remains on Firebase Hosting. The chat API lives in the separate `worker/` directory, is database-free, and uses Groq's `openai/gpt-oss-20b` model exclusively. The Worker reads `GROQ_API_KEY` only from a Cloudflare Worker secret.

### Local testing

```sh
# Terminal 1: start the Worker (without a secret, requests return a safe configuration error)
npx wrangler@4.57.0 dev --config worker/wrangler.toml --port 8787

# Terminal 2: configure the frontend and run the site
EVLOID_CHAT_ENDPOINT=http://127.0.0.1:8787 npm run dev
```

Open `http://127.0.0.1:3000`, use the lower-right chat launcher, and send one message. For a live local test, place `GROQ_API_KEY=...` only in the ignored `worker/.dev.vars` file; never put it in the frontend `.env.local` file.

### Production handoff (do not run until approved)

1. Authenticate Wrangler: `npx wrangler@4.57.0 login`.
2. Store the Groq key as a Worker secret—never in `wrangler.toml`, `.env.local`, or frontend configuration:
   `npx wrangler@4.57.0 secret put GROQ_API_KEY --config worker/wrangler.toml`
3. Deploy the Worker:
   `npx wrangler@4.57.0 deploy --config worker/wrangler.toml`
4. Copy the deployed Worker base URL (for example, `https://evloid-ai.<account>.workers.dev`) and set it in the Firebase build environment as `EVLOID_CHAT_ENDPOINT`. The public generated file contains only this endpoint URL.
5. Run `npm run build`, then deploy Firebase Hosting: `firebase deploy --only hosting`.

The Worker accepts only `POST /api/chat`, permits `https://evloid.com` plus the explicitly listed `LOCAL_DEV_ORIGINS`, limits requests and messages, and returns generic errors without exposing provider details.
