export type RunnerMetrics = {
  readonly elapsedSeconds: number;
  readonly distanceMeters: number | null; // null when GPS not available
  readonly paceSecPerKm: number | null;   // null when GPS/pace not available
  readonly hasGps: boolean;
  readonly hasPace: boolean;
};
