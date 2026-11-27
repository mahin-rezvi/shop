import { createPostgresStore } from "./postgres-store.js";
import { getRedis } from "./redis-client.js";

const databaseUrl = process.env.DATABASE_URL?.trim();
const postgres = databaseUrl ? createPostgresStore(databaseUrl) : null;

export async function getStorage() {
  return postgres ?? getRedis();
}

export async function withClosedStorage() {
  if (postgres) return;
  const redis = await getRedis().catch(() => null);
  if (redis?.isOpen) await redis.disconnect();
}
