import type { Config } from "drizzle-kit";

// drizzle-kit does not auto-load .env files; load the root .env explicitly.
// Bun supports this natively.
const url = process.env["DATABASE_URL"];
if (!url) {
  throw new Error(
    "DATABASE_URL is not set. Make sure .env is loaded (e.g. bun --env-file=../../.env run db:migrate)"
  );
}

export default {
  schema: "./src/schema/index.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url },
} satisfies Config;
