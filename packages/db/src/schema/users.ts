import { pgTable, text, timestamp, boolean } from "drizzle-orm/pg-core";

// Column names and types must match Better Auth's Drizzle adapter expectations.
// emailVerified is boolean (Better Auth sets it to false initially, not a timestamp).
export const users = pgTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
});
