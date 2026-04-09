# Audio Engine Specification

The audio engine is a standalone TypeScript package (`packages/engine`) with no React dependency. It is consumed by `apps/mobile`. This document is the complete technical specification — a mobile developer should be able to implement the engine from this document alone.

---

## 1. Core Requirements

- Audio continues when the screen is locked or the app is backgrounded. This is non-negotiable.
- The user's music (Spotify, Apple Music, etc.) continues playing. When narration plays, the OS ducks the background music. When narration ends, music returns to full volume.
- All mission audio is pre-downloaded. No streaming during a run.
- Trigger-to-audio-start latency: under 300ms.
- Offline-first: engine operates without network. All state is local.

### Recommended Library

**`react-native-track-player`** — preferred over `expo-av` for this use case.

Reasons:
- Native background audio support with persistent notification (required for locked screen)
- Built-in queue management
- Audio focus / ducking integration on both iOS and Android

`expo-av` can handle basic playback but requires significantly more custom work for background audio and does not natively manage the OS notification required on Android.

### Audio Session Configuration

**iOS:** `AVAudioSession` category `playback` with `.duckOthers` option. Set at engine init. This allows audio to continue when screen locks and automatically ducks other audio apps.

**Android:** `AudioFocus` request with `AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK`. The foreground service and notification are mandatory for background audio — without them, Android will kill the audio within minutes.

---

## 2. Playback System

### 2.1 Trigger Types

| Type | Description | MVP | v2 |
|---|---|---|---|
| `time` | Fires at elapsed mission seconds | Yes | — |
| `manual` | Fired directly by game logic (mission_start, mission_complete) | Yes | — |
| `pace` | Fires when rolling average pace crosses a threshold | No | Yes |
| `gps` | Fires when distance to a waypoint is within radius_meters | No | Yes |
| `heartrate` | Fires on BPM threshold | No | Future |

**GPS and pace are optional.** At engine init, capabilities are declared:

```ts
interface EngineCapabilities {
  hasGPS: boolean;
  hasPace: boolean;  // pedometer or GPS-derived pace
}
```

If `hasGPS` is `false`, all `gps`-type triggers in the scenario are skipped. If `hasPace` is `false`, all `pace`-type triggers are skipped. Time and manual triggers always fire.

**Pace triggers are inputs, never outputs.** The engine watches what the runner is doing. It never tells the runner what to do. Pace triggers fire based on the runner's actual current pace, enabling reactive narrative — "they are right behind you" when the runner is slowing, not "run faster."

### 2.2 Queue Management

The queue is a priority-ordered list of `AudioCue` objects awaiting playback.

**Priority levels:**

| Level | Value | Behavior |
|---|---|---|
| `critical` | 3 | Plays immediately. Preempts currently playing cue if that cue is `interruptible: true`. If not interruptible, queued at front. |
| `normal` | 2 | Queued. Plays after current cue finishes. |
| `ambient` | 1 | Fills silence only. Skipped if any `normal` or `critical` cue is queued or playing. |

**Interruptible flag:** If a cue playing has `interruptible: true` and a `critical` cue fires, the playing cue fades out in 500ms and the critical cue starts.

**Queue flush:** On mission end or unrecoverable error, the queue is flushed. Default behavior: fade out current cue in 500ms, clear queue. A `flush({ immediate: true })` option stops audio immediately.

### 2.3 Playback State Machine

States: `idle | loading | playing | paused | ducked | completed | error`

| Current State | Event | Next State |
|---|---|---|
| `idle` | `load()` called | `loading` |
| `loading` | Load complete | `idle` (ready) |
| `loading` | Load failed | `error` |
| `idle` | `start()` called | `playing` |
| `playing` | `pause()` called | `paused` |
| `playing` | Narration cue starts | `playing` (OS ducks external music) |
| `playing` | Narration cue ends | `playing` (OS restores external music) |
| `playing` | Queue empty | `idle` |
| `playing` | Mission complete | `completed` |
| `paused` | `resume()` called | `playing` |
| `paused` | `stop()` called | `idle` |
| `playing` | Phone call / interruption | `paused` (emit `engine:interrupted`) |
| any | `stop()` called | `idle` |
| any | Unrecoverable error | `error` |

Note: `ducked` is an OS-level state (background music is ducked), not an engine-level state. The engine does not manage this — it is handled automatically by the audio session configuration.

---

## 3. Audio File Structure

### 3.1 File Naming Convention

```
{mission_id}_{scene_id}_{cue_index}_{voice}_{mood}.mp3
```

Examples:
- `m001_s01_001_marta_neutral.mp3`
- `m001_s04_001_marta_tense.mp3`
- `m002_s07_003_marta_dry.mp3`

All components lowercase. Cue index is zero-padded to 3 digits.

### 3.2 Directory Layout

```
storage/
  missions/
    m001/
      m001_s01_001_marta_neutral.mp3
      m001_s02_001_marta_neutral.mp3
      m001_s04_001_marta_tense.mp3
      ...
    m002/
      ...
  ambient/
    ambient_surface_wind.mp3
    ambient_surface_rain.mp3
    ambient_surface_silence.mp3
    ambient_underground_hum.mp3
```

Mission audio lives under its mission directory. Ambient loops live separately and are shared across missions.

On mobile, files are stored in the app's document directory after download. Path is resolved relative to that root.

### 3.3 AudioCueMetadata TypeScript Interface

```ts
type Voice = 'marta' | string;  // string for future NPCs
type Mood = 'neutral' | 'tense' | 'urgent' | 'dry' | 'quiet';
type TriggerType = 'time' | 'pace' | 'gps' | 'manual';
type Priority = 'critical' | 'normal' | 'ambient';

interface GPSWaypoint {
  lat: number;
  lon: number;
  radius_meters: number;
}

interface AudioCueTrigger {
  type: TriggerType;
  value: number | string | GPSWaypoint;
  // number = seconds (time) or min/km (pace)
  // string = 'mission_start' | 'mission_complete' (manual)
  // GPSWaypoint = GPS trigger
}

interface AudioCueMetadata {
  id: string;               // matches filename stem
  mission_id: string;
  scene_id: string;
  cue_index: number;
  voice: Voice;
  mood: Mood;
  duration_ms: number;      // populated after TTS render
  script: string;           // Polish source text
  tts_notes: string;        // direction for TTS or voice actor
  trigger: AudioCueTrigger;
  priority: Priority;
  interruptible: boolean;
  file_path: string;        // relative to storage root
}
```

### 3.4 Silence Handling

If the queue is empty and no ambient is playing: engine emits `engine:silence`. The app layer may play a configured ambient loop or leave true silence. Engine never crashes on empty queue.

Between narration segments, ambient loops (if configured for the mission) play at full volume. When a narration cue starts, the OS audio session ducks external music — ambient loops managed by the engine are ducked manually at the engine level (volume reduced to 20% during narration, restored over 500ms after).

---

## 4. Scenario State Machine

### 4.1 Mission States

```
not_started → briefing → active → completed → cooldown → stopped
                ↓              ↓
            paused_by_user ←→ active
                              ↓
                            failed
```

| State | Description |
|---|---|
| `not_started` | Mission downloaded, not yet started |
| `briefing` | Mission start sequence playing (manual trigger scenes) |
| `active` | Run in progress, triggers being evaluated |
| `paused_by_user` | User explicitly paused via UI |
| `completed` | All narrative scenes done. `mission:complete` event fired. Marta handoff line (`_cooldown_start.mp3`) plays. |
| `cooldown` | Narrative over. Run still recording (time, distance, GPS). Engine releases audio focus after handoff line — external music resumes freely. No ducking. No narration. Player runs until ready to stop. |
| `stopped` | Player tapped Stop Run. `RunRecord` finalised with full elapsed time and distance. `mission:stopped` event fired. |
| `failed` | Mission abandoned or timeout exceeded |

### 4.2 Scene States

| State | Description |
|---|---|
| `pending` | Trigger not yet met |
| `triggered` | Trigger condition met, cue queued |
| `playing` | Audio cue currently in playback |
| `done` | Audio cue finished |
| `skipped` | Trigger type not available (e.g. GPS unavailable) or scene not reached |

### 4.3 Scene Chaining (Linear — MVP)

Scenes are evaluated on a tick (every 1 second). For each `pending` scene:
1. Check if trigger condition is met given current `RunnerMetrics`.
2. If met: set scene to `triggered`, add cue to queue.
3. When cue finishes: set scene to `done`.
4. Evaluate next scene.

Scenes do not wait for prior scenes to complete unless explicitly sequenced. A scene with `trigger: time, trigger_value: 600` fires when elapsed_seconds >= 600, regardless of whether earlier scenes have finished playing.

### 4.4 Branching (v2 — do not implement in MVP)

A scene may declare a `branches` array. After the scene's cue finishes (`done`), the engine evaluates branch conditions in order and activates the first matching branch's `next_scene_id`. If no branch matches, the engine continues evaluating scenes normally.

```ts
interface SceneBranch {
  condition: {
    type: 'pace_avg' | 'flag' | 'always';
    operator?: '<' | '>' | '==';
    value?: number | string;
  };
  next_scene_id: string;
}
```

### 4.5 Lifecycle Events

The engine emits these events. The app layer listens and responds.

| Event | Payload | Description |
|---|---|---|
| `mission:start` | `{ mission_id }` | Mission entered `active` state |
| `mission:pause` | `{ mission_id, elapsed_seconds }` | User paused |
| `mission:resume` | `{ mission_id }` | User resumed |
| `mission:complete` | `{ mission_id, elapsed_seconds, distance_m }` | All narrative scenes done; handoff line begins |
| `mission:cooldown` | `{ mission_id }` | Handoff line finished; audio focus released; external music resumes |
| `mission:stopped` | `{ mission_id, run_record: RunRecord }` | Player tapped Stop Run; full record finalised |
| `mission:fail` | `{ mission_id, reason }` | Mission failed |
| `scene:trigger` | `{ scene_id }` | Scene trigger condition met |
| `scene:complete` | `{ scene_id }` | Scene audio finished |
| `cue:start` | `{ cue_id }` | Audio cue playback started |
| `cue:end` | `{ cue_id }` | Audio cue playback ended |
| `engine:silence` | — | Queue empty, no ambient playing |
| `engine:interrupted` | `{ reason }` | Phone call or system interruption |
| `engine:error` | `{ code, message, cue_id? }` | Non-fatal error |

---

## 5. MVP Scope (v1)

What is implemented in v1:

- Trigger types: `time` and `manual` only
- No branching — linear scene evaluation only
- Single FIFO queue — no priority system
- No ambient audio management
- No ambient ducking (handle at audio mix/render time if needed)
- Mission states: `not_started`, `briefing`, `active`, `paused_by_user`, `completed`, `cooldown`, `stopped`
- Scene states: all (but `skipped` only fires for unsupported trigger types)
- Locked screen audio: required even in MVP
- OS audio ducking of external music: required even in MVP

What is stubbed but not implemented:
- Pace trigger evaluation (capability declared, skips gracefully)
- GPS trigger evaluation (capability declared, skips gracefully)
- Branching evaluator
- Priority queue
- Ambient audio channel

---

## 6. v2 Additions

- **Pace triggers**: rolling 30-second average pace calculation from GPS deltas or pedometer. Compared against trigger threshold.
- **GPS triggers**: haversine distance from current position to waypoint. Fires when within `radius_meters`.
- **Priority queue**: replace FIFO with priority-ordered queue. Add `critical` / `normal` / `ambient` levels. Add preemption logic.
- **Ambient audio channel**: secondary channel for ambient loops. Ducked to 20% volume during narration cues, restored over 500ms after.
- **Branching evaluator**: evaluate `branches` array after scene completion.

---

## 7. TypeScript API Surface

```ts
interface RunnerMetrics {
  elapsed_seconds: number;
  distance_m: number;
  pace_min_per_km: number;   // 0 if pace unavailable
  heart_rate_bpm?: number;
}

interface MissionManifest {
  id: string;
  title: string;
  duration_minutes: number;
  scenes: AudioCueMetadata[];
  ambient?: {
    file_path: string;
    volume: number;  // 0–1
  };
}

interface RunRecord {
  mission_id: string;
  started_at: string;           // ISO 8601
  mission_elapsed_seconds: number;  // narrative portion only (active state)
  total_elapsed_seconds: number;    // mission + cooldown combined
  distance_m: number;           // full run including cooldown
  gps_track?: Array<{ lat: number; lon: number; timestamp: string }>;
}

class AudioEngine {
  load(mission: MissionManifest): Promise<void>
  start(): void
  pause(): void
  resume(): void
  stopRun(): void   // player-initiated end: saves RunRecord, emits mission:stopped
  stop(): void      // emergency abort: discards RunRecord, no save
  updateMetrics(metrics: RunnerMetrics): void  // called every second by GPS/pedometer
  on(event: string, handler: (payload?: unknown) => void): void
  off(event: string, handler: (payload?: unknown) => void): void
  getState(): { mission: MissionState; queue: AudioCue[] }
}
```

---

## 8. Error Handling

All errors are non-fatal unless marked `UNRECOVERABLE`.

| Code | Cause | Behavior |
|---|---|---|
| `AUDIO_NOT_FOUND` | MP3 file missing from local storage | Emit `engine:error`, skip cue, continue |
| `AUDIO_DECODE_ERROR` | Corrupt or unsupported file | Emit `engine:error`, skip cue, continue |
| `AUDIO_INTERRUPTED` | Phone call, system interruption | Emit `engine:interrupted`, pause mission |
| `LOAD_TIMEOUT` | Manifest load exceeded timeout | Emit `engine:error` with `UNRECOVERABLE`, stop |
| `INVALID_MANIFEST` | Manifest fails validation | Emit `engine:error` with `UNRECOVERABLE`, stop |

On `AUDIO_NOT_FOUND`: log the missing file path so it can be flagged for re-download.
