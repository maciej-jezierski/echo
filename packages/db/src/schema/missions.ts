import { pgTable, text, integer, timestamp } from "drizzle-orm/pg-core";

export const missions = pgTable("missions", {
  id: text("id").primaryKey(), // e.g. "m001"
  title: text("title").notNull(),
  difficulty: text("difficulty").notNull(), // "easy" | "medium" | "hard"
  schemaVersion: text("schema_version").notNull().default("1"),
  description: text("description"),
  durationMinutes: integer("duration_minutes").notNull(),
  publishedAt: timestamp("published_at", { mode: "date" }),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});
