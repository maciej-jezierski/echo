# DRIFTER

A Polish-language audio running game. You are a Stalker. You venture to the surface. Marta talks to you through your earpiece. You run back.

In-world base name: **AZYL**. Inspired by Zombies, Run!

---

## Status

Pre-alpha. Documentation phase. No code yet.

See [docs/roadmap.md](docs/roadmap.md) for build phases.

---

## Repository Layout

```
azyl/
├── apps/
│   ├── mobile/          # Expo (React Native) — the game
│   └── web/             # Vite + React — admin dashboard, mission management
│   └── api/             # Node API — auth, mission serving, TTS, sync
├── packages/
│   ├── engine/          # Audio engine — pure TypeScript, no React dependency
│   ├── scenarios/       # YAML mission files, JSON schema, compiled manifests
│   ├── db/              # Drizzle ORM schema + migrations
│   └── shared/          # Shared TypeScript types (MissionManifest, RunnerMetrics, etc.)
├── docs/                # All documentation (start here)
└── .env.example         # Environment template
```

---

## Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| Mobile app | Expo / React Native | Managed or bare workflow |
| Web dashboard | Vite + React | Admin only, not player-facing |
| API server | Node (Fastify) | Port 3001 |
| Database | PostgreSQL + Drizzle | |
| Auth | Better Auth | Email/password, session tokens |
| TTS / Audio render | ElevenLabs | Renders Marta's voice from Polish scripts |
| AI scenario gen | Google Gemini | Generates new missions on demand |
| Storage | Local (dev) / S3 (prod) | Pre-rendered MP3 files |
| Monorepo | Turborepo | Shared types, parallel builds |
| External sync | Strava API | Post-run activity upload |

---

## Documentation Index

| Document | Purpose | Read this when... |
|---|---|---|
| [docs/world-bible.md](docs/world-bible.md) | Narrative, tone, characters, lore | Writing scenarios, voice direction, any UI copy |
| [docs/architecture.md](docs/architecture.md) | System design, data flows, monorepo structure | Starting on any layer of the codebase |
| [docs/audio-engine-spec.md](docs/audio-engine-spec.md) | Audio engine technical spec | Building `packages/engine` or `apps/mobile` audio integration |
| [docs/scenario-format.md](docs/scenario-format.md) | `.scenario.yaml` authoring guide | Writing or editing missions |
| [docs/tts-pipeline.md](docs/tts-pipeline.md) | ElevenLabs integration, voice config, quality checklist | Rendering audio from scripts |
| [docs/ai-mission-generator.md](docs/ai-mission-generator.md) | AI-driven mission generation spec | Building the Gemini-powered mission generator |
| [docs/integrations.md](docs/integrations.md) | Strava and future external integrations | Building post-run sync features |
| [docs/roadmap.md](docs/roadmap.md) | Build phases, MVP definition, open questions | Planning what to build next |

---

## Quick Start

```bash
cp .env.example .env
# fill in values

bun install          # or pnpm install
bun dev              # starts api + web in parallel via turbo
```

Mobile app:
```bash
cd apps/mobile
bun expo start
```

---

## Key Design Principles

1. **The game never tells you to run faster.** It only narrates the situation. You decide.
2. **Offline-first.** Missions work without internet. Sync happens when you're back online.
3. **GPS and pace are optional.** Time-based triggers always work. GPS/pace are enhancements.
4. **Locked screen.** Audio continues when the screen is off or you switch apps.
5. **Music-friendly.** Your Spotify keeps playing. Marta ducks it when she speaks.
