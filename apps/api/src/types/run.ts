export type RunStatus = "in_progress" | "completed" | "abandoned";

export type GpsPoint = {
  readonly lat: number;
  readonly lon: number;
  readonly timestamp: Date;
};

export type RunRecord = {
  readonly id: string;            // client-generated uuid for idempotent sync
  readonly userId: string;
  readonly missionId: string;
  readonly startedAt: Date;
  readonly completedAt: Date | null;
  readonly elapsedSeconds: number;
  readonly distanceMeters: number | null;
  readonly gpsTrack: readonly GpsPoint[] | null;
  readonly status: RunStatus;
  readonly syncedAt: Date | null; // null = pending server sync
};
