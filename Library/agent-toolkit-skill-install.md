# Agent Toolkit skill install record

Recorded 2026-12-28 as proof that the Amplify skill from the AWS Agent Toolkit was installed and used to build this app.

Command:

```
aws agent-toolkit add-skill --skill-name aws-amplify --agent universal
```

Output:

```
Installed aws-amplify (v3) to Universal (Codex, Devin, Gemini CLI, OpenCode, Windsurf) — ~/.agents/skills.
```

Installed metadata file: `{"version": "v3"}`

AWS CLI version used: `aws-cli/2.44.9`.

How the skill was used: it supplied the Amplify Gen 3 commands and file layout used here, including `aws amplifygen3 local init --type fullstack` (which created `amplify.jsonc` and `migrations/` and installed `@aws-amplifygen3/backend-client-js`), the migration and row level security pattern, the Vite `define` recipe for inlining `AMPLIFY_BACKEND_URL` and `AMPLIFY_BACKEND_PUBLISHABLE_KEY`, the `spa_fallback` setting, and the deploy commands.
