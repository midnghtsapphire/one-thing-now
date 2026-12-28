# Changelog

All notable changes to this project are recorded here.

## 2026-12-28

- Created the One Thing Now app: React + TypeScript + Vite front end on AWS Amplify (Gen 3), with a brain dump that splits into small steps, a one-step-at-a-time focus card, "Make it smaller", "Not now", gentle progress, and display settings (text size, high contrast, wide spacing, reduced motion, focus mode).
- Added the Amplify backend migration for `otn_steps` and `otn_prefs` with row level security so each signed-in person sees only their own rows.
- Added optional email-and-password sign-in through the Amplify backend client, guest mode that stores steps in the browser, and moving guest steps into an account.
- Added unit tests for the splitter, README, MIT LICENSE, LEDGER, and Library notes.
- Added the submission draft (article, demo video script, checklist) as `Library/submission-draft.md`.
- Made the repository public, as the contest requires a public code repository.
