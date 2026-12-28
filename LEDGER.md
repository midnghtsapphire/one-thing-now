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
