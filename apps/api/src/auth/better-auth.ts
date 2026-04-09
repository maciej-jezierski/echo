import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import type { Db } from "@azyl/db";

// Factory function — returns a configured Better Auth instance.
// Takes db as a parameter so it is injectable and testable.
export const createAuth = (db: Db) =>
  betterAuth({
    database: drizzleAdapter(db, {
      provider: "pg",
      usePlural: true, // our schema exports plural names: users, sessions, accounts, verifications
    }),
    emailAndPassword: {
      enabled: true,
    },
    secret: process.env["BETTER_AUTH_SECRET"]!,
    baseURL: process.env["BETTER_AUTH_URL"] ?? "http://localhost:3001",
  });

export type Auth = ReturnType<typeof createAuth>;
