# TTS Pipeline

Operational guide for rendering audio from scenario scripts using ElevenLabs.

---

## Overview

```
scenario YAML (script + notes)
        ↓
TTS pipeline reads unrendered cues
        ↓
ElevenLabs API call (voice + text + SSML)
        ↓
MP3 file stored in storage/missions/{id}/
        ↓
AudioCueMetadata updated with duration_ms
        ↓
File available for mobile download
```

Input: Polish text in `script` field, direction in `notes` field.
Output: MP3 file matching the naming convention, stored and indexed.

---

## ElevenLabs Voice Configuration for Marta

Voice selection and tuning should be done before production recording. This section documents the finalized settings — fill in after voice is selected.

```
Voice ID:          [to be filled after voice selection]
Model:             eleven_multilingual_v2  (required for Polish)
Stability:         [0.65–0.75 recommended for Marta's even tone]
Similarity boost:  [0.75–0.85]
Style:             0  (no style exaggeration — Marta is flat, not expressive)
Speaker boost:     true
```

**Target voice profile:** Low register, even pace, no rising inflection, no emotional color. Think Polish public radio announcer, not audiobook narrator.

**Testing the voice:** Use the sample lines from [world-bible.md](world-bible.md) as benchmark. All sample lines should be rendered and reviewed before any mission audio is produced.

---

## TTS Notes → ElevenLabs Parameters

The `notes` field in a scenario file contains human-readable direction. The TTS operator translates this into SSML markup or ElevenLabs settings.

| Notes phrase | SSML / parameter translation |
|---|---|
| `"pauza po pierwszym zdaniu"` | `<break time="600ms"/>` between sentences |
| `"pauza po słowie X"` | `<break time="400ms"/>` after word X |
| `"wolniej"` | Reduce speaking rate: wrap in `<prosody rate="slow">` |
| `"pierwsze słowo twardsze"` | No direct SSML — re-render with slightly higher stability, or note for voice actor |
| `"jakby do siebie"` | Lower volume setting, or note for voice actor: quieter delivery |
| `"każde słowo osobno"` | `<prosody rate="x-slow">` or insert `<break time="200ms"/>` between words |
| `"bez emocji"` | Verify `style: 0` in ElevenLabs settings |
| `"rozkaz, nie rada"` | Intent note — check delivery for any rising inflection; re-render if present |

**SSML support:** ElevenLabs supports a subset of SSML. Supported tags: `<break>`, `<prosody rate="">`, `<emphasis>`. Not all standard SSML works — test each tag before relying on it.

---

## Pipeline Steps

### 1. Identify Unrendered Cues

A cue is considered unrendered if:
- No MP3 exists at `storage/missions/{mission_id}/{audio_file}.mp3`
- Or `AudioCueMetadata.duration_ms` is null in the database

Run:
```bash
pnpm tts:status m001
```

Outputs: list of scenes with `[RENDERED]` or `[MISSING]` status.

### 2. Render a Single Cue

```bash
pnpm tts:render m001 s04
```

This reads `m001.scenario.yaml`, finds scene `s04`, applies SSML from notes, calls ElevenLabs, stores the MP3, updates `duration_ms`.

### 3. Render an Entire Mission

```bash
pnpm tts:render m001
```

Renders all unrendered cues in `m001.scenario.yaml`. Skips already-rendered cues (idempotent).

### 4. Force Re-render

```bash
pnpm tts:render m001 s04 --force
```

Overwrites existing MP3. Use when the script or notes have changed and the audio needs updating.

### 5. Render All Missions

```bash
pnpm tts:render --all
```

Renders all unrendered cues across all missions. Runs sequentially to avoid rate limiting.

---

## File Naming

Output files follow the naming convention from [audio-engine-spec.md](audio-engine-spec.md):

```
{mission_id}_{scene_id}_{cue_index}_{voice}_{mood}.mp3
```

The `audio_file` field in the scenario YAML is the filename stem (no `.mp3`). The pipeline appends `.mp3` and stores the file.

Example: `audio_file: m001_s04_001_marta_tense` → stored as `storage/missions/m001/m001_s04_001_marta_tense.mp3`

---

## Quality Review Checklist

Listen to every rendered cue before publishing a mission. Check:

- [ ] **Polish pronunciation** — proper stress on correct syllable (Polish: penultimate syllable, usually). Common failures: loanwords, names, acronyms.
- [ ] **Pause placement** — pauses where the notes specify. No pauses where they don't.
- [ ] **No rising inflection** — Marta never sounds like she's asking a question unless the line is ironic.
- [ ] **Mood consistency** — `tense` cues should feel different from `neutral` ones, but both should feel like Marta.
- [ ] **Duration within expected range** — rough guide: 1 sentence ≈ 3–5 seconds, 2 sentences ≈ 6–10 seconds. Flag outliers.
- [ ] **No artifacts** — no clicks, pops, silence truncation, or cut-off endings.
- [ ] **Volume consistent** — all cues roughly the same perceived loudness. Normalize if needed.

If a cue fails review: note the issue, adjust the notes or SSML, and re-render with `--force`.

---

## Idempotency

The pipeline is idempotent by design:
- Running `pnpm tts:render m001` twice produces the same result as running it once (skips rendered cues)
- `--force` flag explicitly opts into overwriting
- `duration_ms` is updated on every render (including force re-renders)

This means CI can run `pnpm tts:render --all` on every commit without double-billing for unchanged cues.

---

## Cost Estimate

ElevenLabs charges per character of input text.

Rough estimates (as of 2024 pricing — verify current rates):
- Average Marta cue: ~80 characters
- Typical mission (8–10 cues): ~700 characters
- At ~$0.30 per 1,000 characters (Starter plan): ~$0.21 per mission
- 10 missions: ~$2.10
- AI-generated missions (Gemini → TTS pipeline): same per-mission cost

**Re-renders cost the same as initial renders.** Minimize script changes after initial render. Use `--force` deliberately.

Track usage in the ElevenLabs dashboard. Set a monthly limit alert.

---

## Ambient Audio

Ambient loops (wind, rain, underground hum) are not rendered by this pipeline. They are sourced separately:
- License-free from Freesound.org or similar
- Or recorded
- Stored in `storage/ambient/`
- Referenced in scenario YAML under `ambient.file_path`

They do not go through ElevenLabs.
