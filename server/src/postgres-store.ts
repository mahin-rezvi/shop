import { neon } from "@neondatabase/serverless";

export function createPostgresStore(connectionString: string) {
  const sql = neon(connectionString);

  return {
    async get(key: string): Promise<string | null> {
      const [row] = await sql`
        SELECT value FROM dealhaven_values
        WHERE key = ${key} AND (expires_at IS NULL OR expires_at > now())
      `;
      return row?.value ?? null;
    },

    async set(key: string, value: string, options?: { PXAT: number }) {
      const expiresAt = options ? new Date(options.PXAT).toISOString() : null;
      await sql`
        INSERT INTO dealhaven_values (key, value, expires_at)
        VALUES (${key}, ${value}, ${expiresAt})
        ON CONFLICT (key) DO UPDATE SET value = excluded.value,
        expires_at = excluded.expires_at
      `;
    },

    async del(key: string) {
      await sql`DELETE FROM dealhaven_values WHERE key = ${key}`;
    },

    async exists(key: string) {
      const [row] = await sql`
        SELECT EXISTS (SELECT 1 FROM dealhaven_values
          WHERE key = ${key} AND (expires_at IS NULL OR expires_at > now())) AS found
      `;
      return Boolean(row?.found);
    },

    async sAdd(key: string, member: string) {
      await sql`
        INSERT INTO dealhaven_sets (key, member) VALUES (${key}, ${member})
        ON CONFLICT DO NOTHING
      `;
    },

    async sRem(key: string, member: string) {
      await sql`DELETE FROM dealhaven_sets WHERE key = ${key} AND member = ${member}`;
    },

    async sMembers(key: string): Promise<string[]> {
      const rows = await sql`SELECT member FROM dealhaven_sets WHERE key = ${key}`;
      return rows.map((row) => row.member);
    },

    async lPush(key: string, value: string) {
      await sql`INSERT INTO dealhaven_lists (key, value) VALUES (${key}, ${value})`;
    },

    async lRange(key: string, _start: 0, _stop: -1): Promise<string[]> {
      const rows = await sql`
        SELECT value FROM dealhaven_lists WHERE key = ${key} ORDER BY sequence DESC
      `;
      return rows.map((row) => row.value);
    },

    async ping() {
      await sql`SELECT key FROM dealhaven_values LIMIT 1`;
    },
  };
}
