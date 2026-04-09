import { createApp } from "./app";

const port = Number(process.env["PORT"] ?? 3001);

const app = createApp();

app.listen(port, () => {
  console.log(`[api] AZYL API running on http://localhost:${port}`);
  console.log(`[api] Health: http://localhost:${port}/health`);
});
