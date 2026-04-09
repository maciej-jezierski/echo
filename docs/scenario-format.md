# Scenario Authoring Format

This document describes the `.scenario.yaml` file format used to define AZYL missions. It is written for scenario authors — you do not need to be a developer to write missions.

Before writing a mission, read [world-bible.md](world-bible.md). Every line of dialogue must follow Marta's voice rules.

---

## File Location

Each mission lives in its own directory:

```
packages/scenarios/missions/
  m001/
    m001.scenario.yaml
  m002/
    m002.scenario.yaml
  _template/
    template.scenario.yaml   ← copy this to start a new mission
```

File name must match the mission `id`.

---

## Top-Level Mission Metadata

```yaml
schema_version: "1"
id: m001
title: "Pierwsze Wyjście"
duration_minutes: 20
difficulty: easy
description: "Twój pierwszy wypad. Marta daje krótki briefing. Wróć cały."
tags:
  - intro
  - marta
  - zasada_1
```

| Field | Type | Required | Description |
|---|---|---|---|
| `schema_version` | string | yes | Always `"1"` |
| `id` | string | yes | Unique mission ID, e.g. `m001`. Must match directory name. |
| `title` | string | yes | Polish display title shown in mission select |
| `duration_minutes` | integer | yes | Expected total run duration. For AI-generated distance-mode missions, this is estimated from `goal_km / avg_pace`. |
| `difficulty` | enum | yes | `easy`, `medium`, or `hard` |
| `description` | string | no | One-line summary for mission select screen |
| `tags` | list | no | Free-form tags for filtering and reference |

---

## World State Changes — `on_complete`

Defines what happens to the world when the player finishes the mission.

```yaml
on_complete:
  resources:
    food: +2
    medicine: +1
    fuel: 0
  unlocks:
    - m002
  flags:
    - marta_rule_1_delivered
    - first_mission_complete
```

| Field | Description |
|---|---|
| `resources` | Named resource deltas. Use signed integers: `+2`, `-1`, `0`. |
| `unlocks` | Mission IDs unlocked for the player after this mission completes. |
| `flags` | World state flags set to `true` on completion. Used for conditional content in later missions. |

---

## Scene List — `scenes`

A mission is made of scenes. Each scene is one audio cue: one thing Marta (or another voice) says.

Scenes are evaluated every second. A scene fires when its trigger condition is met.

### Scene Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | Unique within mission, e.g. `s01`, `s02` |
| `trigger` | enum | yes | `time`, `pace`, `gps`, or `manual` |
| `trigger_value` | varies | yes | See Trigger Values below |
| `audio_file` | string | yes | Filename stem only (no `.mp3`), e.g. `m001_s01_001_marta_neutral` |
| `script` | string | yes | The full Polish text spoken in this cue |
| `voice` | string | yes | `marta` (or future NPC id) |
| `mood` | enum | yes | `neutral`, `tense`, `urgent`, `dry`, or `quiet` |
| `interruptible` | boolean | yes | Whether a higher-priority cue can cut this one short |
| `notes` | string | no | TTS direction for the voice actor or ElevenLabs |
| `repeat` | boolean | no | Loop this cue (for ambient dialogue) |
| `repeat_interval_seconds` | integer | no | Gap between repeats if `repeat: true` |

### Trigger Values

| Trigger type | Value format | Example |
|---|---|---|
| `time` | Integer seconds since mission start | `600` (= 10 minutes in) |
| `manual` | String: `mission_start`, `mission_complete`, or `mission_cooldown` | `mission_start` |
| `pace` | Float min/km — fires when pace is slower than this | `7.5` |
| `gps` | Object: `{ lat, lon, radius_meters }` | `{ lat: 52.23, lon: 21.01, radius_meters: 50 }` |

**`mission_cooldown`** fires immediately after all narrative scenes are done, before the engine releases audio focus. Use this for the Marta handoff line — the last thing she says before the runner's music takes over. Every mission should have exactly one `mission_cooldown` scene.

**Note:** `pace` and `gps` triggers are v2 features. In MVP, these scenes are skipped if the engine does not have the required capability. Always include fallback `time` triggers for any critical narrative beats.

### Notes Field — TTS Direction

Write the `notes` field in plain language. The TTS operator will translate it into ElevenLabs settings or SSML. Examples:

- `"Równe tempo. Bez emocji."` — consistent flat delivery
- `"Pauza po pierwszym zdaniu. Drugie wolniej."` — timing direction
- `"Pierwsze słowo twardsze."` — stress direction
- `"Jakby do siebie, nie do słuchacza."` — character direction
- `"To jest rozkaz, nie rada."` — intent direction

---

## Marta's Voice Rules (reminder)

When writing scripts:
- Maximum 2 sentences per cue, unless it's a briefing scene
- No exclamation marks
- No instructions about pace ("biegnij szybciej", "zwolnij")
- Present tense, direct address preferred
- Dry care — never emotional
- See [world-bible.md](world-bible.md) for full rules and sample lines

---

## Full Example — Mission 001: "Pierwsze Wyjście"

```yaml
schema_version: "1"
id: m001
title: "Pierwsze Wyjście"
duration_minutes: 20
difficulty: easy
description: "Twój pierwszy wypad. Marta daje krótki briefing. Wróć cały."
tags:
  - intro
  - marta
  - zasada_1

on_complete:
  resources:
    food: 2
    medicine: 0
    fuel: 1
  unlocks:
    - m002
  flags:
    - marta_rule_1_delivered
    - first_mission_complete

scenes:
  - id: s01
    trigger: manual
    trigger_value: mission_start
    audio_file: m001_s01_001_marta_neutral
    script: "Słyszysz mnie. Dobrze. Masz dwadzieścia minut, dwa punkty, wróć tą samą drogą. Nie ma pytań."
    voice: marta
    mood: neutral
    interruptible: false
    notes: "Równe tempo. Ostatnie zdanie lekko wolniej. Bez pauzy między zdaniami."

  - id: s02
    trigger: time
    trigger_value: 90
    audio_file: m001_s02_001_marta_neutral
    script: "Dobry rytm. Nie psuj go."
    voice: marta
    mood: neutral
    interruptible: true
    notes: "Krótko. Jakby mówiła do siebie, nie do słuchacza."

  - id: s03
    trigger: time
    trigger_value: 300
    audio_file: m001_s03_001_marta_dry
    script: "Pierwszy punkt za tobą. Wiem, nie podziękowałeś. Nie musisz."
    voice: marta
    mood: dry
    interruptible: true
    notes: "Suchy humor. Żadnej zmiany tonu na 'nie musisz' — to nie jest uprzejmość, to obserwacja."

  - id: s04
    trigger: time
    trigger_value: 600
    audio_file: m001_s04_001_marta_tense
    script: "Hałas z twojej prawej. Nie sprawdzaj. Idź."
    voice: marta
    mood: tense
    interruptible: false
    notes: "Pierwsze słowo ('Hałas') odrobinę twardsze. Potem spokój. Rozkaz, nie panika."

  - id: s05
    trigger: time
    trigger_value: 720
    audio_file: m001_s05_001_marta_neutral
    script: "Zasada pierwsza. Nie zatrzymuj się. Nigdy."
    voice: marta
    mood: neutral
    interruptible: false
    notes: "Pauza po 'pierwsza'. Drugie zdanie wolniej, każde słowo osobno. To jest zasada, nie rada."

  - id: s06
    trigger: time
    trigger_value: 900
    audio_file: m001_s06_001_marta_quiet
    script: "Cisza. Możesz złapać oddech."
    voice: marta
    mood: quiet
    interruptible: true
    notes: "Najspokojniejszy moment misji. Pierwsza sylaba ('Cisza') jak potwierdzenie, nie polecenie."

  - id: s07
    trigger: time
    trigger_value: 1080
    audio_file: m001_s07_001_marta_quiet
    script: "Drugi punkt. Już wracasz. Zostało mało."
    voice: marta
    mood: quiet
    interruptible: true
    notes: "Prawie do siebie. Każde zdanie krótsze od poprzedniego — jakby liczyła."

  - id: s08
    trigger: manual
    trigger_value: mission_complete
    audio_file: m001_s08_001_marta_neutral
    script: "Wróciłeś. Dobrze."
    voice: marta
    mood: neutral
    interruptible: false
    notes: "Pauza między 'Wróciłeś' a 'Dobrze'. To jest pochwała — ale Marta jej tak nie nazywa."

  - id: s09
    trigger: manual
    trigger_value: mission_cooldown
    audio_file: m001_s09_001_marta_neutral
    script: "Misja skończona. Możesz biec dalej."
    voice: marta
    mood: neutral
    interruptible: false
    notes: "Neutralnie, sprawnie. Nie ciepło. Fakt. Misja się skończyła — bieg należy teraz do biegacza."
```

---

## Validation

Scenario files are validated against a JSON Schema before build.

To validate locally:
```bash
pnpm validate:scenarios
```

To validate a single file:
```bash
pnpm validate:scenario packages/scenarios/missions/m001/m001.scenario.yaml
```

Schema lives at: `packages/scenarios/schema/scenario.v1.schema.json`

CI runs validation on every commit. A failing scenario blocks the build.

### Required fields (validation will fail without these):
- `schema_version`, `id`, `title`, `duration_minutes`, `difficulty`
- At least one scene
- Every scene must have: `id`, `trigger`, `trigger_value`, `audio_file`, `script`, `voice`, `mood`, `interruptible`

---

## Authoring Workflow

1. Copy `packages/scenarios/missions/_template/template.scenario.yaml` into a new directory: `missions/m002/m002.scenario.yaml`
2. Fill in mission metadata
3. Write scenes, following Marta's voice rules
4. Run `pnpm validate:scenarios`
5. Commit the YAML file — CI validates it and generates the audio manifest
6. Send scripts to TTS pipeline for audio rendering (see [tts-pipeline.md](tts-pipeline.md))
7. Audio files are stored in `storage/missions/m002/` and referenced by `audio_file` stems

---

## Branching (v2 Preview)

Branching is not active in MVP. This is what the format will look like when it is:

```yaml
  - id: s04
    trigger: time
    trigger_value: 600
    audio_file: m001_s04_001_marta_tense
    script: "Są za tobą."
    voice: marta
    mood: tense
    interruptible: false
    branches:
      - condition:
          type: pace_avg
          operator: "<"
          value: 7.0
        next_scene_id: s04b_danger
      - condition:
          type: always
        next_scene_id: s05
```

The first matching branch wins. `always` is a fallback — equivalent to the default linear continuation.

Do not write `branches` in MVP scenarios — the engine will ignore them, but keep the format clean.
