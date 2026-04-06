# Imposterr MVP

Mobile-first local pass-and-play web app for the party game "Imposter".

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Zustand (state + local persistence)
- Zod (validation)
- Vitest + Testing Library (unit/component tests)

## Features

- Home page with quick actions and resume paths
- Word set management: create, edit, delete, duplicate
- Setup form with real player names, imposter count, and validation
- Private reveal flow for each named player
- Round end screen with safe host-only answer reveal
- localStorage persistence with recovery-safe parsing and reset action

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Test

```bash
npm run test
```

## Lint

```bash
npm run lint
```
