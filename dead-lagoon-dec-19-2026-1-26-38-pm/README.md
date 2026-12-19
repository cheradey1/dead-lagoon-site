# DEAD LAGOON website

The official static website for DEAD LAGOON, built with React, TypeScript, and Vite.

## Local development

Requires Node.js 22 or later.

```sh
npm ci
npm run dev
```

## Build and checks

```sh
npm run lint
npm run build
```

GitHub Actions deploys the built `dist/` directory to GitHub Pages on pushes to
`main`. The public website uses the `/dead-lagoon-site/` base path.

This static site does not call Gemini or require an API key. Do not place API
keys in client-side code or publish them in this repository.
