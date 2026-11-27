import { createClient, type RedisClientType } from "redis";

let clientPromise: Promise<RedisClientType> | undefined;

/**
 * Prefer REDIS_URL, e.g. redis://default:PASSWORD@HOST:PORT
 * Or set REDIS_HOST, REDIS_PORT, REDIS_USERNAME (optional), REDIS_PASSWORD (optional).
 */
function buildUrl(): string {
  const url = process.env.REDIS_URL?.trim() || process.env.KV_URL?.trim();
  if (url) return url;
  if (process.env.VERCEL && !process.env.REDIS_HOST) {
    throw new Error("Configure REDIS_URL or connect a Redis integration.");
  }
  const host = process.env.REDIS_HOST ?? "127.0.0.1";
  const port = process.env.REDIS_PORT ?? "6379";
  const user = process.env.REDIS_USERNAME ?? "";
  const pass = process.env.REDIS_PASSWORD ?? "";
  const auth =
    user && pass
      ? `${encodeURIComponent(user)}:${encodeURIComponent(pass)}@`
      : pass
        ? `:${encodeURIComponent(pass)}@`
        : "";
  return `redis://${auth}${host}:${port}`;
}

export function getRedis(): Promise<RedisClientType> {
  clientPromise ??= connect().catch((cause: unknown) => {
    clientPromise = undefined;
    throw cause;
  });
  return clientPromise;
}

async function connect(): Promise<RedisClientType> {
  const client: RedisClientType = createClient({
    url: buildUrl(),
    socket: {
      reconnectStrategy: (retries) => retries < 3 ? Math.min(retries * 100, 300) : false,
      connectTimeout: 3_000,
    },
  });
  client.on("error", (error) => console.error("Redis:", error.message));
  client.on("end", () => { clientPromise = undefined; });
  await client.connect();
  return client;
}
