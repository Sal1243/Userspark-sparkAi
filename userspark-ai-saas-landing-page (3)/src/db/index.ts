import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

function createPool(): Pool | null {
  if (!databaseUrl) return null;
  return (
    globalForDb.__arenaNextJsPostgresqlPool ??
    new Pool({ connectionString: databaseUrl })
  );
}

const pool = createPool();

if (pool && process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

/**
 * Graceful DB client. When no DATABASE_URL is configured (e.g. a fresh Vercel
 * deploy), this is `null` so the app still boots and serves the landing page.
 * The pool is only created when a connection string is present.
 */
export const db: NodePgDatabase | null = pool ? drizzle(pool) : null;
