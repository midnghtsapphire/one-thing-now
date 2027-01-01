# Ledger

Append-only record of decisions and facts for this project.

## 2026-12-28

| Item | Value | Source |
| --- | --- | --- |
| Contest | AWS Builder Center "Amplify Your Ideas" hackathon | https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae |
| Deadline | January 15, 2027, 11:59 PM PT (January 16, 2027, 12:59 AM MT) | Contest page and rules, checked 2026-12-28 |
| Required platform | Web app deployed on AWS Amplify, free tier; built with the Amplify skill in the AWS Agent Toolkit | Contest rules (last updated December 9, 2026) |
| Required deliverables | Live public URL, public GitHub repo with README and an OSI-approved license, demo video under 3 minutes, article of 500+ words on Builder Center with running cost, one category tag | Contest rules |
| Category chosen | #daily-life-enhancement | Contest categories |
| Amplify generation used | Gen 3 (`aws amplifygen3`, `amplify.jsonc`, `migrations/`), the "new AWS Amplify" described in the hackathon guide | https://builder.aws.com/content/3NAOwCCvWFVv6OBDblSEhXcaFDk |
| Agent Toolkit skill | `aws agent-toolkit add-skill --skill-name aws-amplify` installed aws-amplify v3 | Local install output, 2026-12-28 |
| Local checks | Production build passes; 5 of 5 splitter tests pass; guest flow checked in headless Chrome; migration applied to local PostgreSQL 17 and row level security confirmed (a second user sees, updates and deletes 0 of the first user's rows; anonymous role has no access) | Local test run, 2026-12-28 |
| Deployment | Not deployed yet: no AWS credentials are configured in the build environment | `aws amplifygen3 app list` returned "AWS credentials not found" |

## Superseded — do not use

- None.

## 2026-12-28 (later)

| Item | Value | Source |
| --- | --- | --- |
| Submission draft | Article draft about 800 words, demo video script about 2:30, checklist | \`Library/submission-draft.md\` |
| Recommended category | #daily-life-enhancement | Contest categories |

## 2026-12-28 (formatting)

- Corrected stray escape characters in the changelog line for the submission draft.

## 2026-12-28 (visibility)

- Repository made public, as the contest requires a public code repository. Checked while signed out: the GitHub page returns HTTP 200.

## 2026-12-30

| Item | Value | Source |
| --- | --- | --- |
| AWS credentials check | No AWS credentials available: `aws sts get-caller-identity` returned "No AWS credentials found" through the AWS API connector, and the AWS CLI returned "Unable to locate credentials". Production deploy not done; no live URL yet. Credentials are to be supplied through the Secret bot. | Check on 2026-12-30 |
| Demo video | 1:35, 1920x1080, narrated with burned-in high-contrast captions; says "AWS Amplify Your Ideas Competition" in the opening line and shows it on the title and end cards. Recorded from the local production build in guest mode, because the app is not deployed. Not uploaded yet. | Local recording, 2026-12-30 |
| YouTube description | Starts with #AWSAmplifyCompetition | `Library/youtube-description.txt` |
| Polished article | About 950 words; Audrey's personal "aha" moment left as a marked spot, not invented | `Library/submission-article-polished.md` |
| Still needed to submit | AWS credentials for the production deploy, YouTube upload of the demo, builder.aws.com sign-in to publish the article, join the hackathon and submit | Contest rules |

## 2026-12-30 (production deployment)

| Item | Value | Source |
| --- | --- | --- |
| Live app | https://one-thing-now.amplify.app. This supersedes the earlier entries saying the app was not deployed. | Production deployment 2ll768z2w5, 2026-12-30 22:54 MT |
| Deployment method | AWS Amplify (Gen 3), app `one-thing-now`, us-east-2, production environment; direct CLI source upload with no Git connection | AWS CLI output |
| Backend | Ready on the production branch; migration `20261228160000_create_one_thing_now` applied; backend health check returned 200. Amplify reported that its optional local row level security lint did not run because the required local tooling was unavailable. | AWS CLI output |
| Resource settings | Default app settings with scoped roles; managed default firewall; no additional integrations. The preview environment has no deployment. | App overview |
| Live checks | Desktop 1440px and phone 390px: page loaded, account form opened, brain dump split into steps, "Make it smaller", "Done" and "Not now" worked, and guest progress persisted after reload. No browser console errors. No horizontal overflow at the default text size. At 390px with extra large text and high contrast, the layout widened to about 426px. Account creation and signed-in saving were not tested in production. | Browser checks, 2026-12-30 |
| Current article | `Library/submission-article-live.md` | This commit |
| Final demo video | Narrated version in Audrey's voice, kept outside the repository; video URL still pending upload | Final contest materials |
| Backend pause during judging | On the free plan, the backend pauses after 7 days without use. Check it before judging starts on January 16, 2027, and keep checking through February 12, 2027. If paused, resume it with `aws amplifygen3 backend resume --app one-thing-now --region us-east-2` and confirm the backend returns to READY. | Amplify skill, backend environments reference |

## 2026-12-30 (mobile number readability)

| Item | Value | Source |
| --- | --- | --- |
| Reported issue | Numbers cut off when opening the live app on an Android phone | Report at 2026-12-30 23:03 MT |
| Findings | At 360, 390 and 412px, preview steps showed no step numbers, and long text or numbers in the single-line preview editor ran past the visible edge. The header title did not wrap, widening the page at 360px with large text and at all three widths with extra large text. The other displayed time estimates and counters were not clipped in the browser checks. | Before-change browser checks |
| Production deployment | https://one-thing-now.amplify.app, deployment d2sogdk0v7, us-east-2; backend ready; no new migrations | AWS CLI output |
| Verification | Live checks at 360, 390 and 412px with normal, large and extra large text, each in calm and high-contrast colors, plus extra large text with high contrast and wide spacing. No clipping or horizontal overflow found; lowest measured enabled-text contrast was 8.29:1. Production build, lint and 5 unit tests passed. | Browser and local checks, 2026-12-30 |

## 2026-12-31 08:30 MT - Demo video v3 with presenter

- What: Added Library/aws-amplify-demo-audrey-voice-v3.mp4 (64.27 seconds, 1920x1080).
- Why: Audrey Evans asked for the contest videos to have more bang and to put her on camera, using her HeyGen avatar.
- How: Rendered one HeyGen avatar video of her digital twin, lip-synced to the previous version's narration audio, with an energetic gesture setting. No walking look exists among her avatars. Placed her full-frame beside a large title for the intro and the ending, and in a rounded picture-in-picture frame during the demo. Added section title cards, a music bed with impact hits at the silent section changes, and kept the previous narration, timing and crossfades unchanged. Extended the ending so the final card holds for 3 seconds after the last word before the fade.
- Verified: Full decode succeeded. Speech recognition of the final audio matched the script, including "Thanks for watching". The last word ends near 60.4 seconds, the hold lasts about 3 seconds, and the fade follows.
- Files: Library/aws-amplify-demo-audrey-voice-v3.mp4, CHANGELOG.md, LEDGER.md.

## 2026-12-31 11:20 MT - Demo video v4

- What: Added Library/aws-amplify-demo-audrey-voice-v4.mp4 (64.27 seconds, 1920x1080).
- Why: Audrey Evans chose her original HeyGen look "Audrey with pastel hair podcasting" as the presenter for the contest videos.
- How: Generated one HeyGen video of that original photo look, lip-synced to the v3 narration audio in her voice clone. Rebuilt the v3 layout with that presenter, kept the v3 audio track unchanged, and kept the closing card visible for about 3 seconds after the last spoken word before the fade.
- Verified: Full decode succeeded. The audio stream is identical to the v3 audio stream. Speech recognition matched the script, including "Thanks for watching", which ends near 60.4 seconds. The closing card remains visible until about 63.5 seconds, then fades.
- Files: Library/aws-amplify-demo-audrey-voice-v4.mp4, CHANGELOG.md, LEDGER.md.

## 2026-12-31 20:20 MT - Demo video v5

- What: Added Library/aws-amplify-demo-audrey-voice-v5.mp4 (51.71 seconds, 1920x1080).
- Why: Audrey Evans approved the HeyGen look "Audrey podcasting - slim, healthy teeth" for the contest videos.
- How: Generated one HeyGen video of that look on Avatar 6 Pro, lip-synced to the existing narration audio in her voice clone. Rebuilt the v4 layout with that presenter, then shortened each section join to about 0.21 to 0.25 seconds of gap, with 40 ms audio crossfades and short dissolves. Captions and visuals were cut on the same timeline.
- Verified: Full decode succeeded. Speech recognition matched the script, including "Thanks for watching". The closing card stays visible for more than 3 seconds before the fade.
- Files: Library/aws-amplify-demo-audrey-voice-v5.mp4, CHANGELOG.md, LEDGER.md.
