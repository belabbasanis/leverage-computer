# Leverage — First-Run Prototype ("Arrival")

Interactive prototype of the Leverage Computer onboarding + first session,
built on the UI baseline of [TropicolX/slack-clone](https://github.com/TropicolX/slack-clone)
with **auth removed** (Clerk stripped, mock user) and **all external services
removed** (Stream Chat/Video, Prisma/sqlite — replaced with local mock data).

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

No env vars, no API keys, no sign-in.

## What it shows

**Scenario A — rich import.** Rana, technical founder of Fieldnote,
heavy Claude Code user (142 sessions, 9 skills, 3 automations).

1. `/` — onboarding, two screens, no stepper:
   - **Connect**: one CLI command (`npx leverage connect`); the screen
     advances on its own when the machine links.
   - **Materialize**: the import log — sessions become channels, files land
     on the company VM, automations keep running.
2. `/client` — a Slack-style workspace, **already inhabited**:
   - channels built from the imported session clusters (marked *draft*
     until you confirm the split)
   - the **machine panel** (fieldnote-vm): live filesystem, processes, uptime
   - the workspace agent DMs you first — orientation, then a real decision
     (A/B channel organization: reshuffles the sidebar live), then the
     resurrection of an abandoned session (spawns a visible process, posts
     a reviewable diff in #fieldnote-api), then the privacy disclosure and
     the teammate-invite hook.

## Design rules encoded here

- Agent messages must be grounded in the user's real imported context AND
  ask for something only the human can give (decision, approval, taste).
- The machine's activity never goes fully off-screen during first session.
- No fake progress: counts and durations reflect the (mock) import.
- Everything imported is private-until-promoted; the agent discloses the
  privacy line it drew.

## Companion doc

See `leverage-onboarding-prd.md` (delivered alongside this repo) for the
full PRD: flow spec, mocked scenarios (rich/thin/second-user), metrics,
risks, open questions.
