import pg from 'pg';
import { config } from '../config.js';

const { Pool } = pg;

export const pool = new Pool({
  connectionString: config.databaseUrl,
  max: config.pgPoolMax,
  idleTimeoutMillis: config.pgIdleTimeoutMs,
  connectionTimeoutMillis: config.pgConnTimeoutMs,
  statement_timeout: 5000,
  query_timeout: 5000,
});

let dbAvailable = false;

pool.on('error', (err) => {
  console.warn('[postgres] Idle client error:', err.message);
  dbAvailable = false;
});

export async function checkDatabaseConnection() {
  try {
    await pool.query('SELECT 1');
    dbAvailable = true;
    return true;
  } catch (err) {
    dbAvailable = false;
    console.warn('[postgres] Database unavailable, using cached in-memory fallback:', err.message);
    return false;
  }
}

export function isDatabaseAvailable() {
  return dbAvailable;
}

export async function safeQuery(text, params = []) {
  if (!dbAvailable) {
    return null;
  }
  try {
    const result = await pool.query(text, params);
    return result;
  } catch (err) {
    console.warn('[postgres] Query failed, falling back gracefully:', err.message);
    return null;
  }
}

export async function closePool() {
  try {
    await pool.end();
  } catch {
    // ignore shutdown error
  }
}
