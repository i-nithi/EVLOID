# Pseudocode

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
