# Roadmap

Build sequence for AZYL. Each phase has a clear exit condition.

---

## MVP Definition

The minimum version that proves the core loop works:

- One mission playable end-to-end on iOS
- Time-based triggers only (no GPS, no pace)
- Marta's voice rendered via ElevenLabs
- Audio continues when screen is locked
- User's music ducks when Marta speaks
- Auth (email/password), no social login
- No Strava sync, no AI generation
- Local-only run state (no server sync needed for MVP run)

If someone can download the app, start a mission, run for 20 minutes with Marta speaking at the right moments, and get back to AZYL — that's the MVP.

### Access Model

| Content | Account required | Subscription required |
|---|---|---|
| Intro mission (Mission 1) | No | No |
| Main story missions (2–15) | Yes | No |
| AI-generated missions | Yes | Yes |

The intro plays without any account creation. It is the first thing a new user experiences. Account creation is prompted after the intro completes. AI narration (generated missions) requires a paid subscription.

---

## Phase 1 — Foundation

**Goal:** Working monorepo, auth, shared types, database.

- [ ] Initialize Turborepo monorepo with `apps/mobile`, `apps/web`, `apps/api`, `packages/engine`, `packages/scenarios`, `packages/db`, `packages/shared`
- [ ] `packages/shared`: define core types (`MissionManifest`, `AudioCueMetadata`, `RunnerMetrics`, `WorldState`, `RunRecord`)
- [ ] `packages/db`: Drizzle schema for `users`, `sessions`, `missions`, `user_mission_runs`, `world_state`
- [ ] `apps/api`: Fastify setup, Better Auth integration, basic health check
- [ ] `apps/mobile`: Expo setup, auth screens (sign in / sign up), secure token storage
- [ ] `apps/web`: Vite + React setup, auth, placeholder dashboard

Exit: user can register, log in on mobile, and see an authenticated screen.

---

## Phase 2 — Audio Engine v1

**Goal:** Time-triggered audio playback on mobile, locked screen working.

- [ ] `packages/engine`: implement `AudioEngine` class with `load`, `start`, `pause`, `resume`, `stop`, `updateMetrics`, event emitter
- [ ] Trigger evaluation: `time` and `manual` types only
- [ ] Linear scene chain (no branching)
- [ ] Single FIFO queue
- [ ] `react-native-track-player` integration: background audio, locked screen, foreground service (Android), background mode (iOS)
- [ ] OS audio ducking: configure `AVAudioSession` (iOS) and `AudioFocus` (Android) so narration ducks external music
- [ ] Capability declaration: `hasGPS: false`, `hasPace: false` in MVP — `pace` and `gps` trigger types skip gracefully
- [ ] Engine tests: unit tests for trigger evaluation, queue, state machine

Exit: a hardcoded test scenario plays audio at the right time, screen locks, music ducks, audio continues.

---

## Phase 3 — Content Pipeline

**Goal:** Mission 001 written, rendered, and playable.

- [ ] `packages/scenarios`: YAML format, JSON Schema (`scenario.v1.schema.json`), validation script (`pnpm validate:scenarios`)
- [ ] Mission 001 (`m001.scenario.yaml`): full scenario written to production quality
- [ ] TTS pipeline: `pnpm tts:render` command integrating ElevenLabs API
- [ ] Marta voice selected and tuned in ElevenLabs (voice ID, stability, similarity)
- [ ] Mission 001 audio rendered and reviewed against quality checklist
- [ ] Ambient audio sourced for surface (wind) and optional silence
- [ ] Audio files stored in `storage/missions/m001/`
- [ ] API endpoint: `GET /missions/m001/manifest` returns compiled `MissionManifest`
- [ ] API endpoint: `GET /audio/m001/{filename}` serves or proxies audio files

Exit: mission 001 audio is fully rendered and passes quality review.

---

## Phase 4 — Mobile MVP

**Goal:** Full mission loop playable on real device.

- [ ] Mission select screen (shows available missions from API)
- [ ] Pre-run download: check local cache, download missing audio files, show progress
- [ ] Run screen: elapsed time, distance (display only), pause/resume button
- [ ] Audio engine wired to run screen: `AudioEngine.load → start → updateMetrics tick → events → UI updates`
- [ ] Mission complete: show summary (time, distance), mark complete locally
- [ ] World state updated locally on mission complete
- [ ] Offline detection: if offline, mission plays from local cache, sync queued for later
- [ ] Run record stored locally, synced to `POST /runs` when online
- [ ] Mission 002 authored and rendered (validates the pipeline is repeatable)

Exit: user runs mission 001 on a real device, screen locked, music ducking, mission completes and saves.

---

## Phase 5 — v2 Features

**Goal:** Optional GPS, pace-reactive narration, branching.

- [ ] GPS integration: request location permissions, track `distance_m` and position during run
- [ ] Pace calculation: rolling 30-second average from GPS deltas
- [ ] Pace triggers: evaluate `pace`-type scenes in engine when `hasPace: true`
- [ ] GPS triggers: evaluate `gps`-type scenes when `hasGPS: true`
- [ ] GPS track recording: store lat/lon/timestamp array in `user_mission_runs.gps_track`
- [ ] Priority queue: replace FIFO with priority-ordered queue, add preemption logic
- [ ] Ambient audio channel: secondary channel, duck to 20% during narration
- [ ] Branching evaluator: evaluate `branches` array after scene completion
- [ ] Mission 003+ authored with pace-aware scenes (fallback time triggers included)

Exit: a mission plays differently based on runner's actual pace, gracefully degrades when GPS is denied.

---

## Phase 6 — Strava + External Sync

**Goal:** Post-run Strava sync working.

- [ ] Strava OAuth2 connection flow in mobile settings
- [ ] `POST /integrations/strava/connect` — exchange code, store tokens
- [ ] `strava_connections` table in DB
- [ ] Token refresh logic
- [ ] Post activity to Strava after mission complete (duration + distance)
- [ ] GPX upload for GPS-tracked runs (v2 prerequisite)
- [ ] Offline sync queue: retry Strava post on reconnect
- [ ] Settings: enable/disable Strava sync per user

---

## Phase 7 — AI Mission Generator

**Goal:** Endless missions when the main story is done.

- [ ] System prompt written and versioned (`packages/scenarios/prompts/system.v1.md`)
- [ ] `POST /missions/generate` endpoint: assembles prompt, calls Gemini, validates output
- [ ] Automated guardrails checks (pace commands, exclamation marks, sentence count, schema)
- [ ] Human review queue in `apps/web`
- [ ] TTS pipeline integration: auto-trigger rendering on approval
- [ ] Generated missions appear in player's mission list when main story complete
- [ ] Player rating UI (1–5 stars, optional)
- [ ] Shared mission pool: promote high-rated generated missions to all players

---

## Phase 8 — Web Dashboard

**Goal:** Admin tooling for content management.

- [ ] Mission list: view all missions (authored + generated), status, publication state
- [ ] Mission detail: YAML editor with schema validation, TTS render trigger
- [ ] TTS render UI: view render status per cue, re-render individual scenes
- [ ] World state viewer: per-user resource and flag inspection
- [ ] AI generation control: enable/disable auto-publish, review queue
- [ ] Analytics: missions started / completed, average duration, drop-off by scene

---

## Open Questions

These are unresolved design or technical decisions that will need answers before the relevant phase.

| Question | Phase | Notes |
|---|---|---|
| **Marta's Rule 3** | Phase 3+ | Narrative arc not yet defined. Placeholder in world bible. |
| **Chodzący mechanics** | Phase 5 | Are they purely narrative (Marta's descriptions) or is there a game mechanic (e.g. pace-triggered danger events)? The world bible leaves it open. |
| **Unknown signals** | Season 2 | Not explained in Season 1. Reserved. |
| **Android background audio** | Phase 2 | Need to test foreground service + notification on Android 13+. Permission model changed in Android 13. |
| **GPS accuracy during run** | Phase 5 | Needs real-world testing. Urban canyons (buildings blocking signal) can cause large position jumps. Need smoothing or outlier rejection. |
| **Multiplayer / social** | Future | Out of scope for Season 1. Two Stalkers running together is narratively interesting. Not specced. |
| **Expo managed vs bare workflow** | Phase 1 | `react-native-track-player` requires a bare workflow (or Expo config plugin). Decide before Phase 1 ends. |
| **Polish TTS voice selection** | Phase 3 | ElevenLabs voice for Marta must be selected and auditioned before any audio production begins. This decision is hard to reverse. |
| **Mission difficulty balance** | Phase 4 | Is `difficulty: easy/medium/hard` based on distance, duration, narrative tension, or all three? Define criteria before Mission 002+. |
