import { serve } from "@hono/node-server";
import app from "./app.js";
import { getStorage } from "./storage.js";

const port = Number(process.env.PORT ?? 8787);

async function main() {
  await getStorage();
  serve({ fetch: app.fetch, port });
  console.log(`API listening on http://127.0.0.1:${port}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
