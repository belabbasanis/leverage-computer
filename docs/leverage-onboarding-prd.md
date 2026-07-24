# PRD — Leverage First-Run Experience ("Arrival")

**Author:** Anis · **Status:** Draft v1 · **Scope:** Day-zero onboarding + first session, with hooks into days 1–10
**Design language:** Linear-derived midnight system (Void `#08090a` canvas, hairline borders, single acid-lime accent) · **Stack:** React + shadcn/ui + Tailwind

---

## 1. Problem

The current onboarding is a configuration wizard: pick an AI provider → OAuth → company lookup → pick a context source → approve a proposed setup → land in an empty #general. Every screen in that flow could belong to "another AI Slack," and the final frame — an empty channel with a message box — is the purest possible screenshot of that category. The things that make Leverage a different category (a persistent shared machine, agents that inhabit it, work that accumulates) never appear on screen.

**The job of first-run is not to configure the product. It is to make the category legible in under three minutes.**

## 2. Who this is for (ICP)

A **technical founder at the solo→team inflection point** (typically post-seed, 3–15 people). They already run a personal agent stack — Claude Code, Codex, etc. — with months of accumulated sessions, skills, CLAUDE.md files, and automations sitting on disk. They are the champion *and* the buyer. Their core pain: coordinating a team around agentic work without losing context or visibility.

Two consequences drive everything below:

1. **They arrive warm.** Their context already exists in machine-readable form. Onboarding is a *migration*, not a cold start. (This is the escape hatch from the Friend-necklace curve: we don't shorten the time-to-context, we transplant a user who already has it.)
2. **Single-player Leverage is only marginally better than their terminal.** The product becomes irreplaceable at the *multiplayer* moment. Day zero exists to earn the teammate invite in week one.

## 3. The three ahas (and which we can deliver when)

| # | Aha | When deliverable | Day-zero treatment |
|---|-----|------------------|--------------------|
| 1 | "My solo agent world just became a **place**" | Minutes (via import) | **Deliver fully** |
| 2 | "My teammate walked in with full context" | Days | **Stage a preview** (share affordance, invite hook) |
| 3 | "The workspace noticed my patterns and improved itself" | Weeks | **Foreshadow honestly** (one automation drafted from *imported* history — real data, not theater) |

## 4. Design principles

1. **Show the machine, never require reading it.** The founder gets chills from a live file tree; their future ops hire must never *need* it. Machine surfaces are ambient, not gates.
2. **Native medium, real material.** Linear onboarded with tutorial *issues* because the product was issues. Leverage onboards with *work in progress on the user's own imported context*. No toy tasks, no lorem-ipsum demo data — a demo eureka is a shallow eureka.
3. **Agents initiate.** The user should be the recipient of attention, not the operator of a wizard. Inbound DMs from agents establish the multiplayer social contract before any human teammate exists.
4. **Every agent DM passes two tests:** (a) grounded in the user's real imported context; (b) needs something only the human can give — a decision, an approval, taste. Anything failing either test is a tooltip in a costume. (Portal 2 rule: each party holds half the solution.)
5. **Co-presence never breaks.** The machine's live activity (files, processes, traces) stays persistently visible during the first session — the A Way Out split-screen. Never let the agent's work go fully off-screen.
6. **Pacing is directed, not scripted.** DMs and reveals respond to what the user actually does (L4D AI-director), not a fixed timer drip.
7. **No theater.** No fake boot animations, no stretched progress bars, no performed enthusiasm. If the import takes 40 seconds, it takes 40 seconds — and the screen shows real work filling in.

## 5. The flow

### Step 0 — Account (only unavoidable friction)
Email or OAuth. Workspace name inferred from domain; never asked. Company lookup runs silently in background — its output lands as a *file* (`company/profile.md`), not a chat paragraph.

### Step 1 — Connect your machine (the whole wizard)
One screen. A single command in a copyable block:

```
npx leverage connect
```

Running it in the founder's terminal does three things at once:
- authenticates this machine to the workspace
- carries over AI-provider credentials already configured on disk (kills the "Which AI account?" picker entirely)
- begins importing sessions, skills, automations, CLAUDE.md / memory files

**Cut from the critical path:** provider picker, context-source grid (Slack/Drive/etc.), setup-proposal approval. Context sources are requested *later, in-product, by an agent with a reason* ("I keep hitting references to a GTM doc I can't read — connect Drive?"). A permission request at the moment of need beats a grid of logos on day zero.

The screen states "this screen continues on its own" — and it does. The moment the CLI handshake lands, the browser advances without a click.

### Step 2 — Materialization (~40–90s, real duration of the import)
Split view. Left: the import log — sessions discovered, clustered, named. Right: the machine panel — a file tree filling in live, processes appearing, uptime counter starting. Counts tick as real objects land: `142 sessions → 4 areas · 9 skills · 3 automations · 2 unfinished projects`.

No "next" button. The user is watching their own history acquire a body. When clustering finishes, the workspace opens.

### Step 3 — Arrival (the product, already inhabited)
The user lands in a workspace that is **already mid-activity on their own material**:
- Sidebar channels derived from their real session clusters (not #general)
- The machine panel (right rail) still live — files settling, an indexing process visible, uptime running
- **Unread DMs from agents** — the Linear "tutorial issues" move, translated to Leverage's native medium. Messages have senders; seeded messages create *presence*, not just content.

### Step 4 — The first exchange (agent-initiated, human-completed)
Three DMs, paced by the director (sent when the user is oriented, not on a timer):

- **DM 1 — the inventory + a decision.** "Import's done. I organized your 142 sessions into four areas — but two of them overlap and I can't tell how you think about the split. Option A: by project. Option B: by activity. Pick one and I'll reshuffle now." *Agent blocked on human judgment; user's choice visibly rearranges the workspace and the file tree.*
- **DM 2 — the resurrection.** "Three things you started and never finished. The most recent — rate-limit handling on `fieldnote-api`, abandoned July 9 — looks about 80% done. Want me to finish it, archive it, or leave it?" *If the user says finish: the machine panel churns in real time — the split-screen moment.*
- **DM 3 — the privacy line.** "14 sessions looked personal rather than company work. I've kept them private to you by default — nothing is team-visible until you promote it. Review the line I drew whenever you want." *Trust at the exact moment it's needed; see §7.*

### Step 5 — The staged preview of aha #2
After the first real exchange completes, one contextual prompt (not a modal): *"This thread — the fieldnote-api revival — is shareable like a doc. When your first teammate joins, they'll arrive with all of this already in their context."* One-click invite affordance. This is the conversion the entire product depends on; day zero's job is to make the founder *want* to show someone.

## 6. Mocked scenarios

### Scenario A — Rich import (primary happy path)
**Persona:** Rana, technical founder of Fieldnote (post-seed, 6 people, 2 non-technical). Heavy Claude Code user: 142 sessions over 5 months, 9 custom skills, 3 cron-style automations, detailed CLAUDE.md.
**Experience:** Full flow above. Clusters: `fieldnote-api`, `investor-materials`, `landing-page`, `misc-experiments`. DM 2 resurrects the abandoned fieldnote-api rate-limit session. DM from pattern-detection: "You've manually assembled a changelog 6 times from git history — I drafted that as a weekly automation, it's in #fieldnote-api, off by default. Turn it on if it's right." *(Aha #3 foreshadowed from real imported history — honest, because the pattern is real.)*
**Target feeling at minute 3:** "It moved my life in here, and it's already working on it."

### Scenario B — Thin import (graceful floor)
**Persona:** Sami, founder, light CLI user: 11 sessions, no skills, no CLAUDE.md.
**Experience:** Same flow, honest inventory: "11 sessions — enough to see two threads of work, not enough to know your patterns yet." One cluster, one channel. DM 2 still works (even thin history contains one unfinished thing). No fake abundance: counts are real. The staged automation is replaced by a forward-looking one: "I'll start noticing patterns as work happens here."
**Rule:** the floor is *smaller*, never *faker*.

### Scenario C — Second user (day 3, the real conversion)
**Persona:** Lena, Fieldnote's ops lead, non-technical, invited by Rana.
**Experience:** No wizard at all. She lands directly in the inhabited workspace — Rana's channels, threads, running automation. One DM, from the workspace agent: "Rana's been here three days. Here's the shape of what exists: [three links — the revived kash-api thread, the changelog automation, the investor-materials channel]. Ask me anything about any of it — I was there." Machine panel is **collapsed by default** for her (principle 1).
**Death Stranding rule:** she should feel like she's walking into a world full of someone's ladders — findable, attributable, usable.

## 7. Privacy (the cliff under the import wedge)

Personal sessions contain things founders won't show a new hire. Defaults:
- Everything imported is **private-until-promoted**. Team visibility is opt-in per thread/area.
- The agent classifies and *discloses its classification* (DM 3) rather than silently deciding.
- Promotion is reversible and auditable (the machine records who promoted what, when).
This is not a settings page; it's a trust moment inside the first five minutes, and it gates whether the invite (aha #2) ever happens.

## 8. Success metrics

| Metric | Target | Why |
|--------|--------|-----|
| Time from `leverage connect` → first agent DM answered | < 5 min | Aha #1 delivered |
| % of first sessions with ≥1 decision-DM completed | > 70% | The exchange, not the tour, is activation |
| % of founders who open ≥1 imported artifact (file/thread) in session 1 | > 60% | "Place" claim landed |
| Teammate invited within 7 days | > 40% | The only number that ultimately matters |
| Second user answers a context question via agent in their session 1 | > 50% | Aha #2 delivered |
| Import failure / empty-cluster rate | < 5% | The floor holds |

Anti-metric: onboarding completion rate of the *wizard* — deliberately not tracked as success; the wizard is two screens and should be invisible.

## 9. Risks

1. **Import quality is hostage to import content.** Mitigation: Scenario B floor; never fake abundance.
2. **Clippy-in-a-trenchcoat.** Agent DMs that are tips in disguise kill the effect. Mitigation: the two-test rule (§4.4) enforced in copy review — every DM must reference real imported objects and request a real human judgment.
3. **Uncanny personality.** Agents perform candor about being agents doing work; never perform teammate enthusiasm.
4. **Privacy breach at import.** One leaked personal session to a teammate ends the account. Private-until-promoted is non-negotiable.
5. **The window problem.** Post-seed teams already have Slack; the import wedge wins the founder, not the team. Days 1–10 (out of scope here, sketched in §10) carry that burden.

## 10. Out of scope (but designed-toward)

- **Days 1–10 arc:** invite nudges at moments of demonstrated value ("this thread you just finished — share it"), first-week automation reveal from *observed* (not imported) behavior, second/third-user arrival variants.
- Slack/Drive/context-source connections (moved in-product, agent-requested).
- Non-CLI onboarding path for engineers discovering bottom-up (explicitly not the ICP right now).
- Cloud-spend substitution narrative.

## 11. Open questions for Eimen

1. What can `leverage connect` actually read today — full session transcripts, or metadata only? (Determines how rich DM 1–2 can honestly be.)
2. Is there a real clustering pipeline, or is day-zero clustering LLM-ad-hoc? (Determines latency budget for Step 2.)
3. Second-user experience: owned by this project or separate? It's where aha #2 lives.
4. How does import handle multi-machine founders (laptop + desktop with divergent state)?

---

*Companion artifact: `leverage-onboarding-prototype.jsx` — interactive walkthrough of Steps 1–5, Scenario A, in the Linear-derived design system.*
