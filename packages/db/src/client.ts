import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema/index";

// Factory function — call once at API startup.
// Fails fast if DATABASE_URL is not set: misconfigured env should not start.
export const createDb = () => {
  const url = process.env["DATABASE_URL"];
  if (!url) throw new Error("DATABASE_URL is not set");
  const sql = postgres(url);
  return drizzle(sql, { schema });
};

export type Db = ReturnType<typeof createDb>;
