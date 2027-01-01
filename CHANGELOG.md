# Changelog

All notable changes to this project are recorded here.

## 2026-12-28

- Created the One Thing Now app: React + TypeScript + Vite front end on AWS Amplify (Gen 3), with a brain dump that splits into small steps, a one-step-at-a-time focus card, "Make it smaller", "Not now", gentle progress, and display settings (text size, high contrast, wide spacing, reduced motion, focus mode).
- Added the Amplify backend migration for `otn_steps` and `otn_prefs` with row level security so each signed-in person sees only their own rows.
- Added optional email-and-password sign-in through the Amplify backend client, guest mode that stores steps in the browser, and moving guest steps into an account.
- Added unit tests for the splitter, README, MIT LICENSE, LEDGER, and Library notes.
- Added the submission draft (article, demo video script, checklist) as `Library/submission-draft.md`.
- Made the repository public, as the contest requires a public code repository.

## 2026-12-30

- Added a polished Builder Center article draft as `Library/submission-article-polished.md`, with a clearly marked spot for Audrey's personal "aha" moment and placeholders for the live app URL and video URL.
- Added the YouTube description, starting with #AWSAmplifyCompetition, as `Library/youtube-description.txt`, and the demo video captions as `Library/demo-video-captions.srt`.
- Recorded a 1 minute 35 second demo video with narration and burned-in captions (kept outside the repository).

## 2026-12-30 (production deployment)

- Deployed the app to AWS Amplify (Gen 3) production in us-east-2 at https://one-thing-now.amplify.app, using direct source upload.
- Added the live URL to the README and submission documents, and added the current article as `Library/submission-article-live.md`. Earlier drafts are kept as history.

## 2026-12-30 (mobile number readability)

- Restored visible step numbers in the brain-dump preview, which were missing because its flexible list items don't display native list markers.
- Made the preview and single-step editors grow and wrap with their text, so numbers and words are fully visible.
- Added fluid sizing, consistent-width digits and wrapping text, fixing horizontal overflow on phones with large and extra large text. Existing colors and reduced-motion support are preserved.

## 2026-12-31 (demo video v3 with presenter)

- Added Library/aws-amplify-demo-audrey-voice-v3.mp4, a punchier cut of the One Thing Now demo. Audrey Evans appears on camera through her own HeyGen digital twin avatar, full-frame for the intro and the ending and in a picture-in-picture frame during the demo. It adds bold high-contrast titles, a music bed with impact hits at each section change, and the same short narration in her voice as the previous version. The ending "Thanks for watching" plays fully, holds for 3 seconds, and then fades out. Earlier videos are unchanged.

## 2026-12-31 (demo video v4)

- Added Library/aws-amplify-demo-audrey-voice-v4.mp4. It keeps the v3 narration, music, timing and captions, and shows Audrey Evans on camera with her original HeyGen look "Audrey with pastel hair podcasting", full-frame for the intro and the ending and in a picture-in-picture frame during the demo. The ending "Thanks for watching" plays in full and stays on screen for about 3 seconds before the fade. Earlier videos are unchanged.

## 2026-12-31 (demo video v5)

- Added Library/aws-amplify-demo-audrey-voice-v5.mp4. It shows Audrey Evans on camera with her HeyGen look "Audrey podcasting - slim, healthy teeth", full-frame for the intro and the ending and in a picture-in-picture frame during the demo. The narration stays in her voice clone. Section joins are tightened to short gaps with 40 ms audio crossfades and short visual dissolves, and the captions and visuals follow the shorter timing. The ending "Thanks for watching" plays in full and the closing card stays on screen for more than 3 seconds before the fade. Earlier videos are unchanged.
