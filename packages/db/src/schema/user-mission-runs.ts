import { pgTable, text, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { users } from "./users";
import { missions } from "./missions";

export const userMissionRuns = pgTable("user_mission_runs", {
  id: text("id").primaryKey(), // client-generated uuid for idempotent sync
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  missionId: text("mission_id")
    .notNull()
    .references(() => missions.id),
  startedAt: timestamp("started_at", { mode: "date" }).notNull(),
  completedAt: timestamp("completed_at", { mode: "date" }),
  elapsedSeconds: integer("elapsed_seconds").notNull(),
  distanceMeters: integer("distance_meters"),
  gpsTrack: jsonb("gps_track"), // GpsPoint[] | null
  status: text("status").notNull().default("in_progress"),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});
