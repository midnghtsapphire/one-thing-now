# AWS Builder Center "Amplify Your Ideas" — submission draft

Prepared 2026-12-28 (MT). Status: **built and tested, not yet deployed or submitted.**

## Contest facts (verified live on 2026-12-28)

- Contest page: https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae
- Rules: https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas?tab=rules (rules last updated December 9, 2026)
- Status: Live. Open December 7, 2026, 5:00 PM PT to **January 15, 2027, 11:59 PM PT** (January 16, 2027, 12:59 AM MT).
- Prize pool: $100,000 cash + $50,000 AWS credits. Each category has a champion ($15,000 + $5,000 credits) and a runner-up ($5,000 + $5,000 credits).
- Judging: Gate 1 AI + human scoring picks the top 100 (week of Jan 18); Gate 2 picks 50 finalists (week of Jan 25); finalists get one week to revise (week of Feb 1); Gate 3 picks 10 winners (week of Feb 8); winners announced the week of Feb 22. Four criteria, 25% each: technical innovation and originality, craft and execution, usefulness and impact, creativity and storytelling.
- Eligibility: 18+, builder.aws.com profile, one entry per person or team (teams up to 5). The US is not on the excluded-country list.

### Required pieces

| # | Requirement | Status |
| --- | --- | --- |
| 1 | Proof the Amplify skill from the AWS Agent Toolkit was installed and used | Done. Installed `aws-amplify` v3 with `aws agent-toolkit add-skill --skill-name aws-amplify`; record in repo `Library/agent-toolkit-skill-install.md`. Take a screenshot of the install output or the skill folder for the submission if a screenshot is requested. |
| 2 | Web app deployed on AWS Amplify, free tier | **Blocked:** no AWS credentials in the build environment. Deploy steps below. |
| 3 | Live public URL | Blocked on #2. |
| 4 | Public GitHub repo with code, README, OSI license | Repo built, MIT license detected: https://github.com/midnghtsapphire/one-thing-now (see visibility note in the report). |
| 5 | Demo video under 3 minutes, public on YouTube/Vimeo/Facebook Video/Youku; verbal mention of the competition; description starts with #AWSAmplifyCompetition; no third-party trademarks or copyrighted music without permission | Script below. Not recorded or uploaded. |
| 6 | Article of 500+ words on Builder Center with overview, problem, "aha" moment, tip/resource, lessons, running cost, category, and links to app, repo, video | Draft below. Not published. |
| 7 | One category tag | Recommended: **#daily-life-enhancement** |
| 8 | Original, not published before | Yes, new app. |

## Entry summary

- **App name:** One Thing Now
- **Tagline:** Dump it all out. See only the next small step.
- **Who it is for:** Adults with ADHD or other neurodivergent minds, and anyone who freezes when the to-do list gets too long.
- **What it does:** Paste a messy brain dump; the app splits it into small steps with rough time estimates; it then shows one step at a time with Done, Make it smaller, and Not now. Display settings: text size, high contrast, wide spacing, reduced motion, focus mode. Guest mode works without an account; optional email/password sign-in saves steps and settings to the Amplify backend, private to each person through row level security.
- **Stack:** React 19 + TypeScript + Vite on AWS Amplify Hosting (Gen 3), Amplify Gen 3 backend (managed Postgres + email/password sign-in), `@aws-amplifygen3/backend-client-js`.
- **Repo:** https://github.com/midnghtsapphire/one-thing-now
- **Live URL:** not live yet (needs AWS deploy).

## Deploy steps (needs an AWS sign-in)

1. Sign in to an AWS account on the build machine: `aws login` (or another credential method set up through Secret). Check with `aws amplifygen3 app list`. Use a region where Amplify is offered, for example `--region us-east-1`.
2. `cd` into the repo and run `aws amplifygen3 deploy` (preview). Then `aws amplifygen3 deploy --env production`.
3. Open the production URL, add a brain dump, and create a test account to confirm sign-in and saving work.
4. Optional: keep the backend awake. On the free Basic plan Amplify pauses an unused backend after 7 days; `aws amplifygen3 backend resume` brings it back. During judging (Jan 16 to Feb 12) the app must stay reachable, so a weekly check or resume is worth scheduling.
5. Cost: the Amplify Basic plan is $0 within its monthly allowances. The app uses no Bedrock, S3 or other paid integrations. Do not add paid services without Audrey's yes.

Note: connecting the GitHub repo for automatic deploys (`aws amplifygen3 app edit --git . --git-branch main`) asks to install the AWS Amplify GitHub App. Audrey's rule is that any GitHub App needs her approval, so deploy from the CLI instead unless she approves the app.

## Short description (for the project form)

One Thing Now is a calm, accessible planner for ADHD and neurodivergent minds. Paste everything on your mind, and it breaks the pile into small steps and shows you just one at a time, with "Make it smaller" when a step still feels too big. Built on the new AWS Amplify with hosting, a Postgres backend, email sign-in and row level security, and designed for WCAG-minded contrast, large touch targets, keyboard use and screen readers.

## Article draft (Builder Center, 500+ words)

**Title:** One Thing Now: turning a brain dump into one small step, built on the new AWS Amplify

**Category:** #daily-life-enhancement

Some days the hardest part of getting things done is not the task itself. It is the pile. For many adults with ADHD, and for plenty of other people too, a head full of "call the vet, buy dog food, pay the bill, clean the kitchen, answer that email" turns into a wall. Every item competes for attention, and the result is often doing none of them. I built One Thing Now for that moment. You dump everything out, it breaks the pile into small steps, and then it shows you only one thing: the next small step.

### What I built

One Thing Now is a web app with three simple parts. First, a brain dump box. You type or paste whatever is on your mind, messy is fine. The app splits it into steps: it handles separate lines and bullets, removes lead-ins like "I need to" or "remember to", and splits "and" only when a new action follows, so "call the vet and buy dog food" becomes two steps while "mac and cheese" stays together. Each step gets a rough time estimate, and you can edit or remove any step before adding it.

Second, the "Right now, just this one thing" card. It shows a single step in large type with three choices: Done, Make it smaller, and Not now. Make it smaller turns a heavy step into a tiny first move, for example "Find the phone number for: Call the vet", and keeps the full step right behind it. Not now moves the step to the end of the line instead of losing it. Progress is gentle: "You finished 3 steps. Every one counts." There are no streaks and no guilt.

Third, display settings. People can choose larger text, high-contrast colors, wide spacing for easier reading, reduced motion, and a focus mode that hides the upcoming list. The default is a white background with dark text, large buttons, clear focus outlines, full keyboard support and messages announced to screen readers.

The app works in guest mode right away, saving steps in the browser. Anyone who wants their steps on more than one device can create an account with email and password.

### How I used AWS Amplify

I built it with the new AWS Amplify (Gen 3) and the Amplify skill from the AWS Agent Toolkit. The front end is React, TypeScript and Vite, hosted on Amplify Hosting. The backend is the Amplify managed Postgres database with email-and-password sign-in. The schema lives in a SQL migration that creates two tables, one for steps and one for display settings. Both tables have row level security, and each row's owner defaults to the signed-in user's id, so one person can never read or change another person's steps. The browser talks to the backend through the Amplify backend client, using the backend URL and publishable key that Amplify provides at build time.

### My "aha" moment

[Personalize before publishing.] The moment that changed the design was realizing that the list itself was the problem. My first version showed all the steps, neatly split, and it still felt like a wall. Hiding everything except the next step made the app feel calm. "Make it smaller" came from the same idea: when even one step feels too big, the answer is a smaller first move, not more motivation.

### A tip that helped

The Amplify skill's "page with sign-in" recipe was the most useful resource. It shows the migration and row level security pattern, and the exact Vite `define` settings that pass the backend URL and publishable key into browser code. Following that recipe kept the backend wiring short and predictable. The `spa_fallback` note was also handy: for a single-page app, use `spa_fallback` instead of a catch-all route, or the scripts and styles get replaced by the HTML page.

### What I learned and what I would do differently

I learned that accessibility and calm design pull in the same direction: plain words, one decision at a time, big targets and strong contrast help everyone. Next time I would test the signed-in flow on the local Amplify stack earlier, add optional reminders, and let people share a step list with a coach or family member. I would also add a gentle "body doubling" timer.

### What it costs to run

The app runs on the Amplify free Basic plan, which includes hosting and the backend, so the expected running cost is $0 per month at hackathon and small-launch traffic. The brain-dump splitter runs entirely in the browser, so there are no AI service calls. The app uses no paid integrations such as Amazon Bedrock or S3. [After deploy, replace this paragraph with the actual usage shown on the Amplify usage page.]

### Links

- Live app: [add production URL after deploy]
- Code: https://github.com/midnghtsapphire/one-thing-now
- Demo video: [add video URL after upload]

## Demo video script (target 2:30, must stay under 3:00)

Video description must begin with: `#AWSAmplifyCompetition`
No copyrighted music. Do not show other companies' logos.

| Time | Screen | Voiceover |
| --- | --- | --- |
| 0:00–0:12 | Title card: "One Thing Now" on white | "Hi, I'm Audrey Evans, and this is One Thing Now, my entry for the AWS Amplify Your Ideas Competition." |
| 0:12–0:30 | A cluttered handwritten-style list of tasks, then the app home | "When your head is full of tasks, the whole pile can feel impossible, especially for ADHD and neurodivergent minds. One Thing Now takes the pile and shows you just one small step." |
| 0:30–0:55 | Type: "call the vet and buy dog food / I need to pay the electric bill / clean the kitchen". Click "Break it into steps". | "I paste my brain dump. The app splits it into small steps, even when two tasks are joined by 'and', and gives each one a rough time." |
| 0:55–1:10 | Edit one preview step, click "Add these steps" | "I can fix any step before adding it." |
| 1:10–1:35 | The "Right now" card. Click "Make it smaller". | "Now I see only one thing. If it still feels too big, Make it smaller gives me a tiny first move, like finding the phone number." |
| 1:35–1:50 | Click Done, then Not now | "Done moves me on, and the counter says every step counts. Not now just moves a step to the end." |
| 1:50–2:10 | Open Display: extra large text, high contrast, wide spacing, focus mode. Show phone-width view. | "Display settings let me choose bigger text, high contrast, wider spacing and focus mode. It works with a keyboard, a screen reader, and on a phone." |
| 2:10–2:25 | Sign in, show steps saved; show repo migration file briefly | "With an optional account, steps are saved in the AWS Amplify backend, and row level security keeps each person's steps private. The app is hosted on AWS Amplify and built with the Amplify skill from the AWS Agent Toolkit." |
| 2:25–2:30 | End card with live URL and repo URL | "One Thing Now: dump it all out, and see only the next small step. Thanks for watching." |

## Submission checklist

- [x] App built and tested locally (build, 5 unit tests, guest flow in headless Chrome, row level security in local Postgres)
- [x] Amplify skill installed (v3) and recorded
- [x] GitHub repo with README and MIT license
- [ ] Repo public (contest requires a public repository)
- [ ] Deployed to AWS Amplify production (needs AWS sign-in)
- [ ] Live URL confirmed from a signed-out browser
- [ ] Demo video recorded, uploaded publicly, description starts with #AWSAmplifyCompetition
- [ ] Article published on Builder Center (needs Audrey's builder.aws.com sign-in), with category tag #daily-life-enhancement
- [ ] Joined the hackathon on Builder Center and submitted the project before Jan 15, 2027, 11:59 PM PT

---

## Update: December 30, 2026

The app is deployed to production and has not yet been submitted to the contest.

- Live app: https://one-thing-now.amplify.app
- Current article: [submission-article-live.md](submission-article-live.md)
