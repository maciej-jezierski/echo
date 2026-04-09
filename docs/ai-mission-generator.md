# AI Mission Generator

Specification for the Gemini-powered mission generator. Used when the main story missions are exhausted, or to provide infinite procedural content beyond the written campaign.

---

## Purpose

The main story (Season 1) has a finite number of hand-authored missions. When a player completes all of them, the game should offer new missions rather than going silent. These generated missions:

- Follow all world bible rules (Marta's voice, no pace commands, no melodrama)
- Adapt to the player's run history (preferred duration, distance)
- Reflect the player's world state (what has happened, what resources they have)
- Produce valid `.scenario.yaml`-compatible output that can be rendered through the normal TTS pipeline

Generated missions are stored as real scenario files. They go through TTS rendering. To the player, they are indistinguishable from authored missions.

---

## System Role

**Google Gemini** generates scenario content. **ElevenLabs** renders the audio. These are separate steps:

```
World state + run history + system prompt
        ↓
Gemini API (text generation)
        ↓
Generated scenario YAML
        ↓
JSON Schema validation
        ↓
Quality guardrails check
        ↓ (if passes)
Human review queue (first N generated missions)
        ↓ (if approved)
TTS pipeline (ElevenLabs)
        ↓
Published to player's mission queue
```

---

## Inputs

The generation prompt is assembled from:

### 1. System Prompt (static, versioned)

Contains:
- The world bible in condensed form (setting, Marta's rules, no pace commands, tone guide)
- The scenario YAML format specification
- Example of a high-quality mission (Mission 001)
- Explicit constraints (see Guardrails section)
- Output format instruction: "Return valid YAML only, no explanation"

The system prompt is versioned in `packages/scenarios/prompts/system.v1.md`. When the world bible or format changes, increment the version and update the prompt.

### 2. Player Goal (explicit, per-generation)

The player picks one of two modes before generation:

| Mode | Field | Example | How it shapes the mission |
|---|---|---|---|
| `time` | `goal_minutes: number` | `30` | `duration_minutes` is set to this value. Scene count and trigger timestamps are distributed across this duration. |
| `distance` | `goal_km: number` | `5.0` | `duration_minutes` is estimated from the player's average pace (`goal_km / avg_pace`). Scene triggers are phrased in terms of journey checkpoints, not clock time. |

For `distance` mode, the generator receives the estimated duration but the scene scripts should reference landmarks and progress ("zbliżasz się do punktu zbiórki") rather than elapsed time ("za pięć minut"). This makes distance-mode missions feel naturally distance-oriented even though they are still driven by time triggers under the hood (v2 will add real GPS triggers).

```json
{
  "goal": {
    "type": "time",
    "value": 30
  }
}
```

or:

```json
{
  "goal": {
    "type": "distance",
    "value": 5.0
  }
}
```

### 3. Player Context (dynamic, per-generation)

```json
{
  "run_history": {
    "avg_pace_min_per_km": 6.2,
    "total_missions_completed": 12,
    "last_run_at": "2026-04-08"
  },
  "world_state": {
    "resources": { "food": 8, "medicine": 2, "fuel": 5 },
    "flags": ["marta_rule_1_delivered", "marta_rule_2_delivered", "first_mission_complete"],
    "unlocked_missions": ["m001", "m002", "m003"]
  },
  "completed_missions": ["m001", "m002", "m003"],
  "next_mission_id": "gen_0012"
}
```

### 4. Optional Thematic Seed

A brief thematic direction passed to vary generated missions:
- `"dostawa leków z opuszczonej apteki"`
- `"sygnał radiowy ze wschodu"`
- `"coś w parku, Marta nie jest pewna co"`

The API can select seeds randomly from a curated list, or accept them as input from the admin UI.

---

## Duration Estimation for Distance Mode

When `goal.type = "distance"`, the API estimates mission duration before passing it to Gemini:

```
estimated_minutes = goal_km / avg_pace_min_per_km
```

Example: 5 km at 6.2 min/km = 31 minutes. This value is passed to Gemini as `duration_minutes: 31`.

The generator is also told in the prompt: "This is a distance-based mission. The player is running approximately {goal_km} km. Write scene scripts that feel distance-oriented — reference how far they've come or how far remains, not how many minutes have passed."

If the player has no run history (new user), use a default pace of 7.0 min/km.

---

## Generation Pipeline

### API Endpoint

```
POST /missions/generate
```

Request body:
```json
{
  "user_id": "uuid",
  "goal": {
    "type": "time",
    "value": 30
  },
  "seed": "optional thematic seed"
}
```

`goal.type` is `"time"` or `"distance"`. `goal.value` is minutes (time) or kilometers (distance). Both fields required.

Response: `{ "mission_id": "gen_0012", "status": "pending_review" }`

### Steps

1. Load player context from DB
2. Assemble prompt (system prompt + player context + seed)
3. Call Gemini API (`gemini-2.5-pro` or latest available)
4. Parse YAML response
5. Validate against `scenario.v1.schema.json` (hard fail if invalid — retry once, then error)
6. Run quality guardrails checks (see below)
7. If passes guardrails: add to human review queue (or auto-publish if review is disabled)
8. On approval: trigger TTS pipeline, mark mission as `rendering`
9. On TTS complete: mark mission as `available`, add to player's mission queue

### Gemini Model Selection

Use `gemini-2.5-pro` for generation. It handles Polish well and produces more consistent YAML than smaller models. If cost is a concern, benchmark `gemini-2.0-flash` — it may be acceptable for simple missions.

---

## Quality Guardrails

Automated checks run before the mission enters human review.

### Hard Fails (reject, retry)

- YAML invalid (does not parse)
- Schema validation fails
- `script` field contains English text in a Polish-language cue
- Any scene lacks required fields

### Soft Fails (flag for human review, do not auto-publish)

| Check | What to look for |
|---|---|
| Pace command detection | Scripts containing: "biegnij szybciej", "zwolnij", "przyspiesz", "idź wolniej", or equivalents |
| Exclamation mark | Any `!` in a Marta script |
| Melodrama indicators | Phrases like "nie mogę uwierzyć", "to niemożliwe", "boję się" in Marta's voice |
| Marta sentence count | More than 2 sentences in a single Marta cue (excluding briefing scene s01) |
| Duration mismatch | Scene count inconsistent with `duration_minutes` (e.g. 3 scenes for a 30-minute mission) |
| Lore violation | Reference to real place names, real events, or technology that contradicts the world bible |

Soft fail threshold: if 2+ soft fails, reject and retry. If 1 soft fail, flag for review but do not auto-reject.

### Retry Logic

On schema validation failure or hard fail: retry once with a note appended to the prompt: "The previous response failed validation. Return only valid YAML matching the schema exactly."

On second failure: log error, do not queue, alert admin.

---

## Human Review Queue

The first 20 generated missions require human approval before publication. After 20 approved missions with low rejection rate, auto-publish can be enabled (admin setting).

Review interface (in `apps/web`):
- Shows generated YAML with script highlighted
- Shows flagged guardrail warnings
- Approve / Reject / Edit buttons
- Reject reason logged for prompt improvement

---

## Prompt Template Structure

The system prompt is versioned at `packages/scenarios/prompts/system.v1.md`.

Key sections:

1. **World context** (condensed world bible — 300 words max)
2. **Marta's rules** (exact quote from world bible)
3. **Format spec** (YAML structure with field descriptions)
4. **Good example** (Mission 001, stripped of comments)
5. **Constraints** (explicit list of what NOT to do)
6. **Output instruction** ("Return only the YAML. No explanation. No markdown code fences.")

The constraints section is the most important for quality. Include explicitly:
- Do not tell the player to run faster or slower
- Do not use exclamation marks
- Maximum 2 sentences per Marta cue (excluding s01 briefing)
- Do not reference real place names
- Do not explain the Chodzący or unknown signals
- Polish only — no English words in scripts
- Mood must match content (don't mark a tension scene as `quiet`)

---

## Mission Caching and Sharing

Generated missions are per-player by default (personalized to their run history and world state). However, missions that pass quality review can optionally be promoted to the shared mission pool — available to all players at a similar progression point.

Promotion criteria:
- Human-approved
- Player rating ≥ 4/5 stars (after sufficient plays)
- No lore violations flagged

Shared missions reduce generation costs: a player whose world state matches a shared mission's context receives the shared mission rather than generating a new one.

---

## Cost Estimate

Gemini API costs vary by model and token count. Rough estimate:
- System prompt: ~2,000 tokens
- Player context: ~300 tokens
- Generated mission: ~800 tokens output
- Total per generation: ~3,100 tokens
- At `gemini-2.0-flash` pricing (~$0.075 per 1M tokens): ~$0.0002 per mission
- At `gemini-2.5-pro` pricing: higher — check current rates

TTS rendering cost is the same as hand-authored missions (~$0.21 per mission at current ElevenLabs rates).

Primary cost driver is TTS, not generation. Batch rendering and caching shared missions keeps costs manageable.

---

## Feedback Loop

After a player completes a generated mission, they can rate it (1–5 stars, optional).

Low-rated missions (≤ 2 stars) are flagged for prompt analysis. Patterns in low-rated missions should inform prompt revisions.

Player ratings feed into:
- Shared mission promotion decision
- Prompt improvement backlog
- Voice quality assessment (if rating correlates with specific voices or moods)
