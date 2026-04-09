# Architecture

System-level view of AZYL. Read this second, after the README.

---

## System Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│  apps/mobile (Expo)                                             │
│                                                                 │
│  ┌─────────────┐   ┌──────────────┐   ┌───────────────────┐   │
│  │  UI / Screens│   │packages/engine│   │ Local Storage     │   │
│  │  (React Native)  │(Audio Engine) │   │ - Audio MP3s      │   │
│  └──────┬──────┘   └──────┬───────┘   │ - Run state       │   │
│         │                 │           │ - Mission manifests│   │
│         └────────────┬────┘           └───────────────────┘   │
│                      │                                          │
│              GPS / Pedometer / Accelerometer                     │
└──────────────────────┬──────────────────────────────────────────┘
                       │ HTTP (when online)
                       │
┌──────────────────────▼──────────────────────────────────────────┐
│  apps/api (Node / Fastify — port 3001)                          │
│                                                                 │
│  - Auth (Better Auth)                                           │
│  - Mission manifest serving                                     │
│  - Audio file delivery (signed URLs or proxy)                   │
│  - TTS invocation (ElevenLabs)                                  │
│  - Run sync (receives completed run data)                       │
│  - AI mission generation (Gemini)                               │
│  - Strava OAuth + activity posting                              │
└───────┬─────────────┬────────────────────────────────────────────┘
        │             │
   ┌────▼────┐   ┌────▼──────────────────────────────┐
   │PostgreSQL│   │ External Services                  │
   │(Drizzle) │   │ - ElevenLabs (TTS render)          │
   └──────────┘   │ - Google Gemini (mission gen)      │
                  │ - Strava API (run sync)             │
                  │ - S3 / local (audio storage)        │
                  └────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│  apps/web (Vite + React — port 5173)                           │
│  Admin dashboard: mission management, TTS render UI,           │
│  world state viewer. Not player-facing.                        │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│  packages/scenarios (build-time)                               │
│  YAML mission files → validated → compiled manifests           │
│  Manifests served by API at runtime                            │
└────────────────────────────────────────────────────────────────┘
```

---

## Monorepo Packages

| Package | Role |
|---|---|
| `apps/mobile` | The game. Expo/React Native. Owns UI, sensor integration, audio engine wiring, auth flow, offline state management. |
| `apps/web` | Admin dashboard. Vite + React. Mission management, TTS render UI, world state visualization. Not player-facing. |
| `apps/api` | API server. Node + Fastify. Auth, mission serving, audio delivery, TTS invocation, run sync, Strava, AI generation. |
| `packages/engine` | Audio engine. Pure TypeScript, no React or Expo dependency. Manages playback, triggers, queue, state machine. |
| `packages/scenarios` | Source: YAML mission files + JSON schema. Build output: compiled `MissionManifest` JSON served by API. |
| `packages/db` | Drizzle ORM schema + migrations. Consumed by `apps/api`. |
| `packages/shared` | Shared TypeScript types: `MissionManifest`, `AudioCueMetadata`, `RunnerMetrics`, `WorldState`, `RunRecord`, etc. |

---

## Data Flow: Mission Start → Audio Playback

1. Player opens mission select screen → app calls `GET /missions` → API returns available missions for player's world state
2. Player selects mission → app calls `GET /missions/m001/manifest` → API returns `MissionManifest` JSON
3. App checks local audio cache: which MP3 files are already downloaded vs. missing
4. Missing files: app calls `GET /audio/m001/{filename}` → API returns signed S3 URL or streams file → app stores in document directory
5. All files ready: `AudioEngine.load(manifest)` — engine validates manifest, maps file paths to local storage
6. Player taps "Start" → `AudioEngine.start()` — engine enters `active` state, begins evaluating triggers
7. Engine tick (every 1 second): for each `pending` scene, check trigger condition against current `RunnerMetrics`
8. Trigger fires → scene transitions to `triggered` → cue added to queue
9. Queue plays cue → OS audio session ducks external music (Spotify etc.) → narration plays
10. Cue ends → OS restores external music → scene transitions to `done` → next evaluation

**Offline behavior:** Steps 1–5 require connectivity. Steps 6–10 are fully offline. Run state is saved locally every 30 seconds. On mission complete, run record is queued for sync.

---

## Offline Sync

The game is designed to be fully playable without internet. Sync happens opportunistically.

**Local state:**
- Downloaded mission manifests (invalidated on API version change)
- Audio MP3 files (cached indefinitely, re-downloaded if missing)
- In-progress run state (saved every 30 seconds to local DB / AsyncStorage)
- Completed run records pending sync

**Sync on reconnect:**
- Completed run records → `POST /runs` → server updates world state, unlocks, resources
- World state delta → returned in sync response → merged into local state

**Conflict resolution:** Server state wins. If the player completed missions offline that the server has already processed, the duplicate is ignored (idempotent run submission via `run_id`).

---

## Auth Flow

1. User registers / logs in via `POST /auth/sign-up` or `POST /auth/sign-in` (Better Auth)
2. Session token returned, stored in secure storage on mobile (`expo-secure-store`)
3. All API requests include `Authorization: Bearer {token}` header
4. Token refresh handled by Better Auth session management
5. On logout: token invalidated server-side, cleared from secure storage

The API and web app are separate processes. Mobile talks directly to the API. The web admin dashboard also talks to the same API.

---

## Audio Storage

| Environment | Storage | Access |
|---|---|---|
| Development | Local filesystem at `STORAGE_PATH` (from `.env`) | API serves files directly |
| Production | S3-compatible bucket | API returns signed URLs (15-minute expiry) for download |

Mobile downloads audio files to the app's document directory before a mission starts. Files are never streamed during a run. The engine references local paths only.

---

## TTS Pipeline (Overview)

Full details: [tts-pipeline.md](tts-pipeline.md)

1. Scenario YAML contains `script` (Polish text) + `notes` (TTS direction) per scene
2. TTS pipeline reads unrendered scenes (no corresponding MP3 in storage)
3. Calls ElevenLabs API with voice config + script + SSML-encoded notes
4. Stores rendered MP3 to `storage/missions/{mission_id}/{filename}.mp3`
5. Updates `AudioCueMetadata.duration_ms` with actual rendered duration
6. File is now available for mobile download

ElevenLabs = audio rendering. Google Gemini = scenario generation assistant. These are separate concerns sharing the AI section of `.env`.

---

## Database Schema (Overview)

Full schema in `packages/db`.

| Table | Purpose |
|---|---|
| `users` | Auth: email, hashed password, created_at |
| `sessions` | Better Auth session tokens |
| `missions` | Mission metadata (id, title, difficulty, schema_version, published_at) |
| `user_mission_runs` | Per-run record: user_id, mission_id, started_at, completed_at, elapsed_seconds, distance_m, gps_track (nullable) |
| `world_state` | Per-user: resources (JSONB), unlocked_missions (array), flags (JSONB) |
| `audio_cue_metadata` | Per-cue: duration_ms, file_path, rendered_at — populated by TTS pipeline |
| `strava_connections` | Per-user Strava OAuth tokens |

---

## Key Design Decisions

**Why Turborepo?**
Shared types between `packages/engine`, `apps/mobile`, and `apps/api` without duplication. A `MissionManifest` type defined once in `packages/shared` is the contract for all three layers.

**Why YAML for scenarios?**
Non-developer writable. Diffable in git. Validatable against JSON Schema in CI. Easier to read than JSON for story content with multi-line Polish text.

**Why offline-first?**
Runners are outdoors. Mobile data is unreliable. A mission that fails because of a network drop at the 15-minute mark is a broken product. Once a mission starts, it must never depend on connectivity.

**Why `react-native-track-player` over `expo-av`?**
Background audio with locked screen requires a foreground service (Android) and background audio mode (iOS). `react-native-track-player` handles this natively with a media notification. `expo-av` requires substantially more custom work to achieve the same result and is less reliable in production.

**Why GPS and pace are optional?**
Not all runners want to grant location permissions. Not all phones have reliable pedometers. The game degrades gracefully to time-based triggers — the narrative still works, just without adaptive pacing. Optional features that require permissions should never be required for the core experience.

**Why ElevenLabs for TTS?**
Best Polish TTS quality at this budget tier. Polish is a morphologically complex language; generic TTS often mispronounces it. ElevenLabs supports Polish with high-quality voice cloning and SSML for fine-grained direction.

**Why separate the API and web admin?**
The web admin is not player-facing. It is an operational tool. Keeping it separate means it can be taken down, redeployed, or replaced without affecting the mobile app.
