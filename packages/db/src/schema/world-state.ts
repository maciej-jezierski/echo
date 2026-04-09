import { pgTable, text, timestamp, jsonb } from "drizzle-orm/pg-core";
import { users } from "./users";

export const worldState = pgTable("world_state", {
  userId: text("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  resources: jsonb("resources").notNull().default({}),
  unlockedMissions: jsonb("unlocked_missions").notNull().default([]),
  flags: jsonb("flags").notNull().default({}),
  updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
});
