export type AudioCueMetadata = {
  readonly id: string;
  readonly filename: string;
  readonly durationMs: number | null; // null until TTS pipeline renders it
  readonly filePath: string;
  readonly renderedAt: Date | null;
};

export type SceneTrigger =
  | { readonly type: "time"; readonly offsetSeconds: number }
  | { readonly type: "distance"; readonly offsetMeters: number }
  | { readonly type: "pace"; readonly minPaceSecPerKm: number; readonly maxPaceSecPerKm: number }
  | { readonly type: "gps"; readonly lat: number; readonly lon: number; readonly radiusMeters: number }
  | { readonly type: "manual" };

export type TriggerType = SceneTrigger["type"];

export type MissionScene = {
  readonly id: string;
  readonly trigger: SceneTrigger;
  readonly cue: AudioCueMetadata;
};

export type MissionDifficulty = "easy" | "medium" | "hard";

export type MissionManifest = {
  readonly id: string;
  readonly schemaVersion: "1";
  readonly title: string;
  readonly durationMinutes: number;
  readonly difficulty: MissionDifficulty;
  readonly description: string | null;
  readonly tags: readonly string[];
  readonly scenes: readonly MissionScene[];
};
