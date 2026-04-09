import Elysia from "elysia";
import { healthRoutes } from "./routes/health";
import { createAuth } from "./auth/better-auth";
import { createDb } from "@azyl/db";
import type { AppError } from "./errors";

// Factory function — creates and configures the Elysia app.
// Separated from index.ts so tests can import without starting a server.
export const createApp = () => {
  const db = createDb();
  const auth = createAuth(db);

  return new Elysia()
    .all("/api/auth/*", ({ request }) => auth.handler(request))
    .use(healthRoutes)
    .onError(({ error, set, request }) => {
      console.error("[unhandled]", request.url, error);
      set.status = 500;
      return {
        code: "INTERNAL_ERROR" satisfies AppError["code"],
        message: "An unexpected error occurred",
      };
    });
};
