# One Thing Now

**Dump it all out. See only the next small step.**

One Thing Now is a calm, accessible planner for busy, ADHD and neurodivergent minds. You paste everything that is on your mind, it breaks the pile into small steps, and then it shows you **one** step at a time, so starting feels possible.

Built for the AWS Builder Center **Amplify Your Ideas** hackathon with the new AWS Amplify (Gen 3): Amplify Hosting for the web app, the Amplify managed Postgres backend, email-and-password sign-in, and row level security so each person only ever sees their own steps.

## What it does

- **Brain dump to steps.** Type or paste a messy list. The app splits lines, bullets and "and" between two actions ("call the vet and buy dog food" becomes two steps), removes lead-ins like "I need to", drops duplicates, and gives each step a rough time estimate. You can edit or remove any step before adding it. All of this runs in the browser: no AI service, no network call, no cost.
- **One thing now.** A single large card shows the next step, with three choices: **Done**, **Make it smaller**, and **Not now** (moves it to the end of the line).
- **Make it smaller.** When a step feels too big, it becomes a tiny first move ("Find the phone number for: Call the vet") followed by the step itself.
- **Gentle progress.** "You finished 3 steps. Every one counts." No streaks, no guilt.
- **Display settings.** Text size (normal, large, extra large), calm or high-contrast colors, wide spacing for easier reading, reduced motion, and focus mode that hides the "up next" list.
- **Guest mode.** Works right away with no account. Steps are saved in the browser.
- **Accounts (optional).** Sign up with email and password through the Amplify backend to keep steps and display settings across devices. Guest steps can be moved into the account after signing in.

## Accessibility and neurodivergent-friendly design

- White background with dark text by default; high-contrast option uses pure black on white.
- Body text starts at 18px and can be made larger.
- Every control is at least 44px tall (most are 48px or more), with a clear focus outline.
- Full keyboard use, a "Skip to content" link, labelled inputs, and status messages announced to screen readers through a polite live region.
- Plain language, one decision at a time, no flashing or auto-playing motion, and a reduced-motion setting.
- Responsive layout that works on phones.

## Tech

| Part | Choice |
| --- | --- |
| Front end | React 19 + TypeScript + Vite (static build in `dist/`) |
| Hosting | AWS Amplify Hosting (Gen 3), `spa_fallback` to `/index.html` |
| Backend | AWS Amplify Gen 3 backend: managed Postgres + email/password sign-in |
| Data access | `@aws-amplifygen3/backend-client-js` (Data API, PostgREST-style) |
| Security | Row level security policies on `otn_steps` and `otn_prefs`, owner defaults to `auth.uid()` |
| Schema | `migrations/20261228160000_create_one_thing_now.sql` |

## Run it locally

Requirements: Node.js 22.12 or later. For the full local backend you also need the AWS CLI 2.43.0 or later and Docker (or Finch).

```bash
npm ci
npm run dev        # guest mode, no backend needed
npm test           # unit tests for the brain-dump splitter
npm run build      # production build into dist/
```

With the local Amplify backend (needs Docker):

```bash
aws amplifygen3 local run   # starts the local backend, applies migrations/, starts the dev server
```

Without the backend variables the app runs in guest mode, which is fully usable.

## Deploy to AWS Amplify

```bash
aws amplifygen3 deploy                    # preview environment
aws amplifygen3 deploy --env production   # production environment
```

Amplify sets `AMPLIFY_BACKEND_URL` and `AMPLIFY_BACKEND_PUBLISHABLE_KEY` during the build. `vite.config.ts` inlines both for the browser. The publishable key only grants the anonymous role or the signed-in user's role; row level security protects the data. No secrets are stored in this repository.

## Project layout

```
Library/        reference notes and sources
migrations/     SQL migrations for the Amplify backend
src/lib/        brain-dump splitter, backend client, storage (guest and cloud)
src/App.tsx     the app
tests/          unit tests
amplify.jsonc   Amplify app settings
```

## License

MIT. See [LICENSE](LICENSE).

## Live app

Try One Thing Now: https://one-thing-now.amplify.app

Deployed to the production environment of AWS Amplify (Gen 3) in us-east-2 on December 30, 2026. The production backend applied the database migration and is ready.
