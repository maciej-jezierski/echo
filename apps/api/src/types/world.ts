export type WorldResources = {
  readonly food: number;
  readonly medicine: number;
  readonly fuel: number;
};

export type WorldState = {
  readonly userId: string;
  readonly resources: WorldResources;
  readonly unlockedMissions: readonly string[];
  readonly flags: Readonly<Record<string, boolean>>;
  readonly updatedAt: Date;
};
