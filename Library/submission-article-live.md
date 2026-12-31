# One Thing Now: turning a brain dump into one small step, built on the new AWS Amplify

**Category:** #daily-life-enhancement
**Contest:** AWS Builder Center "Amplify Your Ideas"
**Status:** Polished draft, not yet published. One spot still needs filling: the video URL. The aha moment was written from Audrey's background and design notes at her request ("Figure it out"); she can edit it.

---

Some days the hardest part of getting things done is not the task itself. It is the pile. For many adults with ADHD, and for plenty of other people too, a head full of "call the vet, buy dog food, pay the electric bill, clean the kitchen, answer that email" turns into a wall. Every item competes for attention, and the result is often doing none of them.

I built **One Thing Now** for that moment. You dump everything out, it breaks the pile into small steps, and then it shows you only one thing: the next small step.

## What I built

One Thing Now is a web app with three simple parts.

**A brain dump box.** You type or paste whatever is on your mind, and messy is fine. The app splits the text into steps. It handles separate lines and bullets, removes lead-ins like "I need to" or "remember to", and splits on "and" only when a new action follows, so "call the vet and buy dog food" becomes two steps while "mac and cheese" stays together. Each step gets a rough time estimate, and you can edit or remove any step before adding it.

**The "Right now, just this one thing" card.** It shows a single step in large type with three choices: **Done**, **Make it smaller**, and **Not now**. Make it smaller turns a heavy step into a tiny first move, for example "Find the phone number for: Call the vet", and keeps the full step right behind it. Not now moves the step to the end of the line instead of losing it. Progress is gentle: "You finished 1 step. Every one counts." There are no streaks, no alarms and no guilt.

**Display settings.** People can choose larger or extra large text, high-contrast colors, wide spacing for easier reading, reduced motion, and a focus mode that hides the upcoming list. The default is a white background with dark text, large buttons, clear focus outlines, full keyboard support, and status messages announced to screen readers. The layout adapts to a phone screen.

The app works in guest mode right away and saves steps in the browser. Anyone who wants their steps on more than one device can create an optional account with email and password.

## How I used AWS Amplify

I built it with the new AWS Amplify (Gen 3) and the Amplify skill from the AWS Agent Toolkit. The front end is React, TypeScript and Vite, set up for Amplify Hosting. The backend is the Amplify managed Postgres database with email-and-password sign-in.

The schema lives in one SQL migration, `migrations/20261228160000_create_one_thing_now.sql`, which creates two tables: one for steps and one for display settings. Both tables have row level security enabled, and each row's owner defaults to the signed-in user's id (`auth.uid()`). Policies allow select, insert, update and delete only when the owner matches the signed-in user, so one person can never read or change another person's steps. I checked this on a local PostgreSQL database: a second user could see, update and delete none of the first user's rows, and the anonymous role had no access.

The browser talks to the backend through the Amplify backend client, using the backend URL and publishable key that Amplify provides at build time. When those values are missing, as in a plain local build, the app simply runs in guest mode. The brain-dump splitter runs entirely in the browser, so the app makes no AI service calls.

## My "aha" moment

I build tools for neurodivergent brains, and I'm a mom with a lot going on at once, so I know the wall well. My aha moment came when the first version worked "perfectly." It split my brain dump into neat steps, and I still froze, because I was staring at the whole list again. The list was never the problem I needed solved. Seeing all of it was. So I hid everything except the one next thing, and my shoulders dropped. That's also where "Make it smaller" came from: when even one step feels too big, I don't need more motivation. I need a smaller first move.

## A tip that helped

The Amplify skill's "page with sign-in" recipe was the most useful resource. It shows the migration and row level security pattern, and the exact Vite `define` settings that pass the backend URL and publishable key into browser code. Following that recipe kept the backend wiring short and predictable. The `spa_fallback` note was handy too: for a single-page app, set `spa_fallback` in `amplify.jsonc` instead of adding a catch-all route, or the scripts and styles get replaced by the HTML page.

## What I learned and what I would do differently

I learned that accessibility and calm design pull in the same direction. Plain words, one decision at a time, big targets and strong contrast help everyone, not only people who use assistive technology.

Next time I would test the signed-in flow on the local Amplify stack earlier, add optional gentle reminders, and let people share a step list with a coach, friend or family member. I would also add an optional "body doubling" timer for people who focus better alongside someone else.

## What it costs to run

The app is designed to run on the Amplify free Basic plan, which includes hosting and the backend, so the expected running cost is $0 per month at hackathon and small-launch traffic. The splitter runs in the browser, and the app uses no paid integrations such as Amazon Bedrock or Amazon S3.

The production app was deployed on December 30, 2026, using Amplify's default hosting, backend and managed firewall settings, without additional integrations.

## Try it

- Live app: https://one-thing-now.amplify.app
- Code (MIT license): https://github.com/midnghtsapphire/one-thing-now
- Demo video: **[add video URL after upload]**

One Thing Now is a planning aid, not medical advice. Dump it all out, and see only the next small step.
